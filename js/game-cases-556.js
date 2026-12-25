/* Clinical Quest cases, set 556 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "fifteen-millilitres-an-hour-59m",
   "chapter": "postoperative-oliguria",
   "chapterTitle": "Postoperative oliguria",
   "title": "Fifteen millilitres an hour",
   "teaser": "Two in the morning, first night after a bowel operation. The nurse rings: 'Only 15 mL of urine an hour. Shall I hang the third litre?' The drug chart lists diclofenac three times a day.",
   "specialty": "Surgical ward",
   "hue": 202,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "No Reflex Litres",
   "diagnosis": "Low urine output after surgery, normal stress response, with diclofenac as a kidney risk",
   "patient": "Man, 59 years, 60 kg",
   "setting": "Surgical ward, regional referral hospital",
   "vitals": {
    "Temp": "37.2 °C",
    "Pulse": "84",
    "BP": "124/72",
    "SpO2": "96%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "This is the commonest call at night after surgery. The reflex litre rarely helps, and three of them drown the lungs and the bowel join. The skill is to find the few who bleed or have a blocked tube."
   },
   "objectives": [
    {
     "t": "Check tube, patient and chart before any fluid",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Tell stress from bleeding and from a failing kidney",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Take away what harms the kidney",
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
   "intro": "<p><b>Bowel resection 14 hours ago, uneventful.</b> <b>15 mL of urine an hour for four hours.</b> He has already had two extra litres tonight. Blood pressure is good.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Urine hour by hour; colour, clots; tube: flushed?; fluid in and out since surgery; blood lost, drains, vomiting; pain, thirst, dizzy, breathless; belly tighter?; kidney, heart, sugar, prostate; drugs: NSAID, ACE inhibitor, gentamicin, contrast",
       "a": "<b>Extra litres: two; blood loss 200 mL; drain 40 mL, thin; not thirsty; takes enalapril at home, given again this evening; diclofenac 50 mg three times a day.</b>",
       "k": "key",
       "min": 1,
       "why": "Two drugs that shut down the kidney's blood flow, on the same chart.",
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
       "t": "Look at the MAN: awake, hands warm, refill, neck veins, tongue; pulse, pressure lying; lungs, ankles; belly: soft or tense, wound, drain; bladder: feel and scan; tube: kink, level, flush with 30 mL",
       "a": "<b>Warm hands, refill 2 s; belly soft; fine crackles at both bases; tube free, flushes easily; bladder empty.</b>",
       "k": "key",
       "min": 1,
       "why": "Warm, clear and not thirsty: he isn't dry. The crackles are the two litres.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Potassium, sodium, creatinine, repeated in the morning",
       "tier": 1,
       "tat": 60,
       "a": "<b>Potassium 4.4; sodium 133; creatinine 1.0 mg/dL (before surgery 0.9).</b>",
       "k": "key",
       "why": "Potassium is what kills in a kidney that stops.",
       "sec": "invest"
      },
      {
       "t": "Haemoglobin, compared with before",
       "tier": 1,
       "tat": 20,
       "a": "<b>11.8 g/dL (12.4 before).</b>",
       "k": "key",
       "why": "No bleeding. A fall of 2 or more would change everything.",
       "sec": "invest"
      },
      {
       "t": "Lactate",
       "tier": 2,
       "tat": 15,
       "a": "<b>1.2 mmol/L.</b>",
       "k": "key",
       "why": "The tissues are getting enough blood.",
       "sec": "invest"
      },
      {
       "t": "Bladder scan",
       "tier": 1,
       "tat": 5,
       "a": "<b>20 mL.</b>",
       "k": "key",
       "why": "No blocked outflow. It takes one minute.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of kidneys and the great vein",
       "tier": 2,
       "tat": 30,
       "a": "<b>Kidneys normal; vein full, hardly moves with breathing.</b>",
       "k": "key",
       "why": "A full vein: more fluid would only leak out.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First step",
     "q": "The nurse stands ready with the third litre. What do you do first?",
     "sec": "glance",
     "teach": "ORDER: 1 TUBE (kink, clot, flush, bladder scan). 2 PATIENT (warm? pulse, pressure, refill, belly, drain). 3 CHART (fluid balance, NSAID, ACE inhibitor, gentamicin). 4 BLOOD (Hb, potassium, creatinine, lactate). THEN decide. OLIGURIA: < 0.5 mL/kg/h. HERE: 15 ÷ 60 = 0.25 mL/kg/h.",
     "options": [
      {
       "t": "Go to him: flush the tube, scan the bladder, then look at the man and his chart",
       "ok": true,
       "why": "A clot in the tube is solved with a syringe, not with a litre.",
       "ref": "Postoperative oliguria chapter, glance, pearls, qbank"
      },
      {
       "t": "Third litre fast, as urine is under 0.5 mL/kg/h",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The number is low, but he isn't dry. The lungs already crackle."
      },
      {
       "t": "Furosemide by phone",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It makes urine, not a healthy kidney. And you haven't seen him."
      },
      {
       "t": "'Normal after surgery', and sleep on",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Often true, but one in this bed bleeds. You must look."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The meaning",
     "q": "Tube free, bladder empty, hands warm, lactate 1.2, haemoglobin stable, two litres ahead. What's going on?",
     "sec": "patho",
     "teach": "AFTER SURGERY stress hormones (ADH, aldosterone) hold back water and salt: little, dark urine for 24–48 h, whatever you pour in. BLEEDING: cold hands, fast pulse, falling Hb. TENSE BELLY with rising pressure on the ventilator: measure BLADDER PRESSURE (compartment syndrome). < 0.3 mL/kg/h predicts kidney injury better than 0.5.",
     "options": [
      {
       "t": "The body's normal stress brake, in a man with enough fluid. But at 0.25 mL/kg/h, watch the kidney closely",
       "ok": true,
       "why": "Under 0.3 the risk of kidney injury rises, so check again.",
       "ref": "Postoperative oliguria chapter, patho, glance, conflicts"
      },
      {
       "t": "He is bleeding inside: back to theatre",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Pulse 84, warm hands, Hb stable. Nothing speaks for it now."
      },
      {
       "t": "His kidneys have failed: dialysis",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Creatinine 1.0 and potassium 4.4 say no."
      },
      {
       "t": "He is still three litres short",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A full vein and crackles say the opposite."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The chart",
     "multi": true,
     "q": "What do you change on the chart tonight? Select all that apply.",
     "sec": "manage",
     "teach": "STOP: NSAIDs (diclofenac, ibuprofen), ACE inhibitor/ARB, gentamicin if possible, contrast. PAIN: paracetamol 1 g every 6 h (≥ 50 kg) + small morphine doses. FLUID: only what he needs, ~1 mL/kg/h (60 mL/h), less if overloaded. CHECK urine 2-hourly, potassium and creatinine in the morning. Doses STANDARD.",
     "options": [
      {
       "t": "Stop diclofenac",
       "ok": true,
       "why": "After surgery it's the commonest avoidable kidney poison.",
       "ref": "Postoperative oliguria chapter, bt note, drugs, pearls"
      },
      {
       "t": "Pause enalapril",
       "ok": true,
       "why": "Restart it once kidneys and pressure are steady.",
       "ref": "Postoperative oliguria chapter, pearls (hold ACE inhibitors), followup"
      },
      {
       "t": "Paracetamol 1 g every six hours, with small doses of morphine if needed",
       "ok": true,
       "why": "Without diclofenac he still needs something for pain, or he won't breathe deeply.",
       "ref": "Analgesia STANDARD"
      },
      {
       "t": "Dopamine drip 'for the kidneys'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It doesn't protect them, and it upsets the heart rhythm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The bed next door",
     "q": "At four: the woman opposite, 62 kg, day one after liver surgery. Urine 10 mL/h, pulse 128, pressure 88/50, cold hands, haemoglobin 10.9 to 7.1. What now?",
     "sec": "scenarios",
     "teach": "FAST PULSE + COLD + FALLING Hb = BLEEDING: two wide lines, blood (4 units crossmatched, group O if it can't wait), tranexamic acid 1 g within 3 hours, warm her, SURGEON to the bed, THEATRE. An empty drain proves nothing: it clots. A small bolus (250 mL) only bridges until the blood arrives.",
     "options": [
      {
       "t": "Call the surgeon now, give blood, prepare theatre: she is bleeding",
       "ok": true,
       "why": "Here the low urine is an alarm, not a stress response.",
       "ref": "Postoperative oliguria chapter, scenarios; bleeding care STANDARD"
      },
      {
       "t": "Same advice as for the man: watch and wait",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Same urine, other patient. That is why you look."
      },
      {
       "t": "Furosemide 40 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It takes away the last of her circulation."
      },
      {
       "t": "The drain is empty, so it can't be bleeding",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Drains clot. The haemoglobin doesn't lie."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Morning",
     "q": "At eight he has passed 45 mL in the last hour, creatinine 1.0, crackles gone. The student asks for the rule. What do you say?",
     "sec": "pearls",
     "teach": "RULE: warm, clear, steady pressure, normal lactate: ACCEPT low urine for 24 hours ('permissive oliguria'), check the bloods. DRY (thirst, fast pulse, vein collapses): 250 mL quickly, look again after 15 minutes, repeat ONLY if it helped. KIDNEY INJURY: < 0.5 mL/kg/h for ≥ 6 h or creatinine up by 0.3 mg/dL.",
     "options": [
      {
       "t": "'Treat the patient, not the bag. Fluid only if he's dry and it helps. Take away kidney poisons. Check again.'",
       "ok": true,
       "why": "It holds for the next hundred nights.",
       "ref": "Postoperative oliguria chapter, glance, qbank (permissive oliguria), overview"
      },
      {
       "t": "'One litre for every hour below 30 mL'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "By morning that's five litres in his lungs."
      },
      {
       "t": "'Furosemide for everybody on night one'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It empties those who are already empty."
      },
      {
       "t": "'Don't measure urine, it only makes trouble'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Then you'd have missed the woman opposite."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Treat the patient, not the bag.</b></li><li>Tube, patient, chart, blood. Only then fluid.</li><li>Warm and stable with low urine on day one is often the stress response. Repeated litres harm.</li><li>Stop diclofenac and pause the ACE inhibitor.</li><li>Fast pulse, cold hands, falling haemoglobin: bleeding. Surgeon, blood, theatre.</li></ul>"
  });

  add({
   "id": "the-mass-and-the-kindest-operation-15f",
   "chapter": "ovarian-germ-cell-tumours",
   "chapterTitle": "Malignant ovarian germ cell tumours (dysgerminoma, yolk sac, immature teratoma)",
   "title": "Her school skirt no longer fits",
   "teaser": "She's fifteen, and the whispering at school is worse than the pain. Her belly has grown in six weeks. The pregnancy test is negative. The scan shows a lump the size of a melon, and the consent form already says 'remove uterus and both ovaries'.",
   "specialty": "Young women's cancer",
   "hue": 332,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Ovary Kept",
   "diagnosis": "Yolk sac tumour of the right ovary, stage IC",
   "patient": "Girl, 15 years, 46 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "37.1 °C",
    "Pulse": "92",
    "BP": "108/66",
    "SpO2": "98%",
    "RR": "18"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "These cancers of girls grow within weeks and are still among the most curable there are. The biggest avoidable harm is an operation that takes away her chance of children for nothing."
   },
   "objectives": [
    {
     "t": "Send three blood markers before the knife",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Protect uterus and healthy ovary",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know when chemotherapy is needed, and guard the lungs",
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
   "intro": "<p><b>Belly growing for six weeks, dull pain on the right.</b> Periods regular since 12. <b>Teased at school because of the belly.</b> She hardly eats. Her mother is afraid to ask.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ALONE first, then with her mother: since when, pain sudden or dull, vomiting; periods, first period; pregnancy possible, consent, abuse; urine, stool; weight, fever, cough; breathless; family: cancer, no periods; operations; fears",
       "a": "<b>Never had sex, says she is safe; pain dull, never sudden; no fever; no cough; fear: 'Will I die? Can I marry?'</b>",
       "k": "key",
       "min": 1,
       "why": "The second question decides the operation.",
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
       "t": "Belly once, gently: side, size, movable, fluid; nodes in groin and above the collarbone; breasts, hair, height (Turner, male chromosomes); lungs; legs swollen; NO internal examination",
       "a": "<b>Firm lump from the pelvis to two fingers above the navel, a little fluid; normal puberty; height normal; nodes free; lungs clear.</b>",
       "k": "key",
       "min": 1,
       "why": "No internal examination in a girl who has never had sex. The scan answers it.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Pregnancy hormone (hCG) in blood",
       "tier": 1,
       "tat": 60,
       "a": "<b>Under 2 IU/L.</b>",
       "k": "key",
       "why": "Pregnancy AND a tumour marker: one tube, two answers.",
       "sec": "invest"
      },
      {
       "t": "AFP and LDH",
       "tier": 2,
       "tat": 120,
       "a": "<b>AFP 8,400 ng/mL (normal under 10); LDH 410 U/L.</b>",
       "k": "key",
       "why": "AFP so high means yolk sac tumour. It must be drawn BEFORE surgery.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the belly, from outside",
       "tier": 1,
       "tat": 30,
       "a": "<b>17 cm mixed solid and fluid lump on the right; left ovary normal; some free fluid.</b>",
       "k": "key",
       "why": "Solid parts in a girl are not a simple cyst.",
       "sec": "invest"
      },
      {
       "t": "CT of belly and chest",
       "tier": 2,
       "tat": 120,
       "a": "<b>One tumour, right ovary; liver, nodes and lungs clear.</b>",
       "k": "key",
       "why": "Clear lungs also matter for the later drug choice.",
       "sec": "invest"
      },
      {
       "t": "Needle sample through the belly wall",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Not done.</b>",
       "k": "key",
       "why": "It would spill tumour cells. The markers suffice.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tubes",
     "q": "Theatre is free this afternoon. The markers aren't back, in fact nobody has drawn them. What do you do?",
     "sec": "pearls",
     "teach": "GIRL or YOUNG WOMAN + solid pelvic lump: AFP, hCG, LDH BEFORE surgery (+ CA-125). AFP = yolk sac. hCG = choriocarcinoma or PREGNANCY. LDH = dysgerminoma. All normal: teratoma, sex cord tumour. Without a starting value the markers can't show whether treatment works. SUDDEN pain + vomiting = twisted: operate TODAY, but draw blood first.",
     "options": [
      {
       "t": "Draw AFP, hCG and LDH now, scan the chest, then operate as planned within days",
       "ok": true,
       "why": "Five minutes for the tubes, years of benefit.",
       "ref": "Ovarian germ cell chapter, pearls (no markers pre-op), invest, flowchart"
      },
      {
       "t": "Operate at once, the markers can follow",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "After surgery they fall, and the starting point is lost for ever."
      },
      {
       "t": "Wait three months: at 15 it's a cyst",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Solid, 17 cm, six weeks: this isn't a cyst."
      },
      {
       "t": "Drain the fluid with a needle",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It carries tumour cells into the belly."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The form",
     "q": "AFP is 8,400. The form says 'remove uterus and both ovaries'. What do you say in the meeting?",
     "sec": "manage",
     "teach": "FERTILITY-SPARING SURGERY: remove only the affected ovary and tube, IN ONE PIECE; wash the belly, look everywhere, sample what looks suspicious. UTERUS and OTHER OVARY stay, even in advanced disease. It doesn't lower the cure rate. Afterwards 85–95% keep their periods.",
     "options": [
      {
       "t": "'Only the right ovary and tube, whole and closed. Uterus and left ovary stay.'",
       "ok": true,
       "why": "She's cured just as often, and can still have children.",
       "ref": "Ovarian germ cell chapter, glance, subtitle, pearls (bilateral oophorectomy)"
      },
      {
       "t": "'Everything out, to be safe'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It brings no extra cure, but early menopause at 15."
      },
      {
       "t": "'Shell out the tumour and leave the ovary'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then it bursts, or a rest stays behind."
      },
      {
       "t": "'No operation. She's too young'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Too young to die of something curable."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The stage",
     "q": "Removed whole, but tumour cells were found on the surface and in the washing fluid: stage IC yolk sac tumour. What next?",
     "sec": "conflicts",
     "teach": "WATCH ONLY: stage IA–IB, properly staged, markers NORMAL afterwards. OTHERWISE BEP (bleomycin, etoposide, cisplatin): 3 cycles if all is removed, 4 if advanced. AFP halves in about 5–7 days (STANDARD): it must fall on that line. Before the start: hearing, kidneys, LUNG test, talk about eggs and periods.",
     "options": [
      {
       "t": "Three cycles of BEP in an experienced centre, with AFP before each",
       "ok": true,
       "why": "All was removed, but it's more than stage IA–IB.",
       "ref": "Ovarian germ cell chapter, subtitle, manage, glance"
      },
      {
       "t": "Watch only, as in stage IA",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Cells in the washing fluid mean it isn't stage IA any more."
      },
      {
       "t": "Radiotherapy to the pelvis",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It destroys the ovary you have just saved."
      },
      {
       "t": "Eight cycles, to be sure",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "More poison for lung, ears and kidneys, without more cure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The cough",
     "q": "Before the third cycle she coughs, and climbing stairs makes her breathless. SpO₂ 93%, no fever. What do you do?",
     "sec": "scenarios",
     "teach": "BLEOMYCIN scars the LUNG: dry cough, breathless, fine crackles, falling gas transfer. STOP bleomycin, go on with etoposide + cisplatin. Exclude infection and clot. OXYGEN: only as much as needed (88–92% is enough), tell every anaesthetist for life. FEVER during chemotherapy: antibiotics within the hour.",
     "options": [
      {
       "t": "Stop bleomycin, scan the lungs, look for infection and clot, and finish without it",
       "ok": true,
       "why": "The lung damage can be permanent. The cure holds without that drug.",
       "ref": "Ovarian germ cell chapter, scenarios (omit bleomycin), pearls"
      },
      {
       "t": "Give it as planned: only one cycle left",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "This one dose can cost her lungs."
      },
      {
       "t": "Cough syrup and next week as usual",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It isn't a cold until you've proved it."
      },
      {
       "t": "Stop all chemotherapy",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then she'd risk the return of a curable cancer."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Her questions",
     "multi": true,
     "q": "AFP is normal, and treatment is over. She asks about her future. What is true? Select all that apply.",
     "sec": "followup",
     "teach": "CURE: excellent, most live as long as others. PERIODS usually return within months; pregnancies are possible and healthy; contraception during chemotherapy and for some time afterwards. FOLLOW-UP: AFP and scans, closest in the first 2 years. LATE EFFECTS: hearing, kidneys, lungs, blood pressure. No SMOKING.",
     "options": [
      {
       "t": "'You can most likely have children one day.'",
       "ok": true,
       "why": "Uterus and one ovary are there, and 85 to 95 of 100 keep their periods.",
       "ref": "Ovarian germ cell chapter, subtitle (menstrual function 85–95%)"
      },
      {
       "t": "'You come for AFP and scans, most often in the first two years.'",
       "ok": true,
       "why": "If it returns, the blood usually shows it first.",
       "ref": "Ovarian germ cell chapter, followup; interval STANDARD"
      },
      {
       "t": "'Tell every doctor that you've had bleomycin.'",
       "ok": true,
       "why": "High oxygen in an anaesthetic can harm those lungs.",
       "ref": "Bleomycin and oxygen STANDARD"
      },
      {
       "t": "'You must never marry or do sport.'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Neither is true. She's to live."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Cure, and keep her future.</b></li><li>A solid pelvic lump in a girl: AFP, hCG and LDH before surgery.</li><li>Take only the affected ovary and tube, in one piece. The uterus and other ovary stay.</li><li>Watch only in stage IA to IB with normal markers. Otherwise three to four cycles of BEP.</li><li>Cough on bleomycin: stop it, finish without it.</li></ul>"
  });

  add({
   "id": "three-on-blood-thinners-one-list-69m",
   "chapter": "periprocedural-anticoagulation",
   "chapterTitle": "Periprocedural management of anticoagulants and antiplatelets",
   "title": "Three thinners, one theatre list",
   "teaser": "Next week's list: three patients, all on blood thinners. Somebody has written the same sentence on every chart: 'Stop 5 days, give enoxaparin.' For one it's right, for one it's harmful, and for one it's a stroke waiting to happen.",
   "specialty": "Before surgery",
   "hue": 228,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "No Copy-Paste Plan",
   "diagnosis": "Atrial fibrillation on warfarin before a hernia operation: stop without bridging",
   "patient": "Man, 69 years, 65 kg",
   "setting": "Pre-operative clinic, regional referral hospital",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "76",
    "BP": "134/80",
    "SpO2": "96%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Too much thinner and the wound bleeds. Too long without and a clot reaches the brain. Most plans go wrong because someone copied the last one."
   },
   "objectives": [
    {
     "t": "Weigh the cut against the clot, for each patient",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop warfarin and DOACs on the right day",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the few who need a bridge, and those who need nothing at all",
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
   "intro": "<p><b>Hernia operation planned in seven days.</b> <b>Warfarin for atrial fibrillation, INR 2.4.</b> High blood pressure and diabetes. No stroke ever. He wants to know when to stop his tablet.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which thinner, dose, last taken, why, since when; stroke, TIA or clot: WHEN; valve: which kind, where; stents: when, which; bleeding before (teeth, birth, surgery); kidney, liver; aspirin, painkillers, herbs; the operation: how deep, which anaesthetic",
       "a": "<b>Warfarin 4 mg; no stroke, no valve, no stent; teeth pulled without trouble; takes diclofenac for his knee 'sometimes'.</b>",
       "k": "key",
       "min": 1,
       "why": "The most important question is 'why do you take it?'",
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
       "t": "Pulse at the wrist and at the heart for a minute; murmur, click of a valve, scar on the chest; bruises; hernia: goes back? (if not: emergency); weight; legs",
       "a": "<b>Pulse irregular, 76; no murmur, no click; hernia goes back easily; no bruises.</b>",
       "k": "key",
       "min": 1,
       "why": "No click means no metal valve. That takes one minute.",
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
       "a": "<b>Irregular, no P waves, rate 76, no ischaemia.</b>",
       "k": "key",
       "why": "It confirms why he takes warfarin.",
       "sec": "invest"
      },
      {
       "t": "INR",
       "tier": 1,
       "tat": 20,
       "a": "<b>2.4.</b>",
       "k": "key",
       "why": "In range (2 to 3). It is repeated the day before surgery.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, with clearance",
       "tier": 1,
       "tat": 60,
       "a": "<b>1.1 mg/dL: (140 − 69) × 65 ÷ (72 × 1.1) = 58 mL/min.</b>",
       "k": "key",
       "why": "It decides mainly for DOACs, dabigatran most of all.",
       "sec": "invest"
      },
      {
       "t": "Blood count",
       "tier": 1,
       "tat": 20,
       "a": "<b>Hb 13.6; platelets 210,000.</b>",
       "k": "key",
       "why": "Never plan a cut without platelets.",
       "sec": "invest"
      },
      {
       "t": "Stroke score (CHA₂DS₂-VASc)",
       "tier": 1,
       "tat": 2,
       "a": "<b>3: age 65 to 74, high blood pressure, diabetes.</b>",
       "k": "key",
       "why": "Under 7 and no stroke within three months: not the very high group.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Patient one",
     "q": "Hernia in seven days, atrial fibrillation, INR 2.4, never a stroke. What do you write for the warfarin?",
     "sec": "glance",
     "teach": "WARFARIN: last tablet 6 days before, so 5 DAYS without. INR the day BEFORE: should be < 1.5; if above, vitamin K 1–2 mg by MOUTH. RESTART the evening of surgery or next day, usual dose. NO BRIDGE in atrial fibrillation or an old clot: more bleeding, not fewer strokes (BRIDGE trial).",
     "options": [
      {
       "t": "Stop five days before, INR the day before, no enoxaparin, restart the evening after surgery or the next day",
       "ok": true,
       "why": "A bridge would only give him bleeding.",
       "ref": "Periprocedural anticoagulation chapter, glance, subtitle"
      },
      {
       "t": "Stop five days before, and enoxaparin 60 mg twice daily to bridge",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "More bleeding, no fewer strokes. That has been tested."
      },
      {
       "t": "Stop on the morning of surgery",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Warfarin works for days. He'd bleed at an INR of 2.4."
      },
      {
       "t": "Stop four weeks before",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Weeks without protection for a cut of half an hour."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Patient two",
     "q": "Woman, 48 years, metal valve in the MITRAL position, warfarin. Planned: bowel resection. What's different?",
     "sec": "scenarios",
     "teach": "VERY HIGH RISK: metal MITRAL valve or old valve types, stroke/TIA within 3 months, clot within 3 months, severe clotting disorder. BRIDGE: stop warfarin 5 days, enoxaparin 1 mg/kg twice daily once INR is < 2, LAST DOSE 24 hours before; again 48–72 h after a large operation. Decide with CARDIOLOGY. NEVER a DOAC with a metal valve.",
     "options": [
      {
       "t": "She's one of the few who need a bridge: enoxaparin, last dose 24 hours before surgery, planned with cardiology",
       "ok": true,
       "why": "A clot on this valve kills.",
       "ref": "Periprocedural anticoagulation chapter, scenarios, subtitle; times: heparin chapter and STANDARD"
      },
      {
       "t": "Same as patient one: no bridge",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A metal mitral valve is the exception to the rule."
      },
      {
       "t": "Change to apixaban, it's easier",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "DOACs are forbidden with metal valves."
      },
      {
       "t": "Enoxaparin until two hours before the cut",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "She'd bleed on the table, and a spinal would be dangerous."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Patient three",
     "q": "Man, 72 years, warfarin, INR 2.6. Planned: one tooth out. He left out last night's tablet on his own, 'like last time'. What do you say?",
     "sec": "pearls",
     "teach": "SMALL BLEEDING RISK: tooth, cataract, minor skin surgery: CONTINUE warfarin if the INR is in range. AFTERWARDS: gauze to bite on for 20–30 min, stitch, tranexamic acid mouthwash 5% 10 mL, 4 times daily for 2 days (STANDARD). NO diclofenac/ibuprofen; METRONIDAZOLE raises the INR.",
     "options": [
      {
       "t": "'Take it again tonight. For one tooth you never stop. We stitch, and you rinse with tranexamic acid.'",
       "ok": true,
       "why": "A bleeding socket can be pressed. A stroke can't.",
       "ref": "Periprocedural anticoagulation chapter, glance, bt note"
      },
      {
       "t": "'Well done. Four more days without, then we pull it.'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Five days of stroke risk for one tooth."
      },
      {
       "t": "'And take enoxaparin meanwhile.'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "A risk on top of a risk, for nothing."
      },
      {
       "t": "'Vitamin K 10 mg before we pull.'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "His warfarin then won't work for a week or more."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The newer tablets",
     "multi": true,
     "q": "The team asks about other tablets. Which sentences are right? Select all that apply.",
     "sec": "overview",
     "teach": "APIXABAN/RIVAROXABAN: small/medium risk omit 1 DAY before, high risk or spinal 2 DAYS; never bridge. DABIGATRAN longer: 2–4 days for high risk depending on the KIDNEY. RESTART 24 h (small) or 48–72 h (large). ASPIRIN: usually continue. CLOPIDOGREL/TICAGRELOR stop 5 days, prasugrel 7. STENT < 1 month: NEVER stop both.",
     "options": [
      {
       "t": "Apixaban: two full days without before an operation with a high bleeding risk, without a bridge",
       "ok": true,
       "why": "Its effect fades by itself within that time.",
       "ref": "Periprocedural anticoagulation chapter, subtitle, glance"
      },
      {
       "t": "Dabigatran needs a longer gap when the kidneys are weak",
       "ok": true,
       "why": "It leaves mostly through the kidney.",
       "ref": "Periprocedural anticoagulation chapter, populations, subtitle"
      },
      {
       "t": "A stent three weeks old: postpone the hernia operation",
       "ok": true,
       "why": "Without both tablets the stent closes, and that's a heart attack.",
       "ref": "Periprocedural anticoagulation chapter, scenarios"
      },
      {
       "t": "Aspirin must always be stopped ten days before",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It usually continues. Only brain, spine and prostate surgery are exceptions."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The day before",
     "q": "Patient one, the day before surgery: INR 1.8. The operation is tomorrow at ten. What do you do?",
     "sec": "manage",
     "teach": "INR 1.5–1.9 the day before: vitamin K 1–2 mg by MOUTH, check in the morning. NOT 10 mg: warfarin then fails for a week or more. Can't wait (EMERGENCY): vitamin K 5–10 mg by slow drip + clotting factor concentrate (PCC); without PCC plasma 15 mL/kg. HERE: 15 × 65 = 975 mL, mind the heart.",
     "options": [
      {
       "t": "Vitamin K 1 to 2 mg by mouth today, INR again in the morning",
       "ok": true,
       "why": "A small dose is enough to get below 1.5.",
       "ref": "Periprocedural anticoagulation chapter, subtitle (oral vitamin K 1–2 mg)"
      },
      {
       "t": "Vitamin K 10 mg into the vein",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "That's for emergencies. Afterwards the warfarin won't work for days."
      },
      {
       "t": "Four units of plasma",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "A litre of fluid and its risks, for a planned hernia."
      },
      {
       "t": "Operate as he is, 1.8 is almost normal",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Under 1.5 is agreed. The scrotum fills with blood quickly."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>One plan per patient.</b></li><li>Warfarin for atrial fibrillation: five days without, INR under 1.5, no bridge.</li><li>Metal mitral valve, or stroke or clot within three months: bridge, together with cardiology.</li><li>Tooth, cataract, small skin cuts: carry on.</li><li>DOACs: one day off, or two before large surgery. Dabigatran longer with weak kidneys. No bridge.</li></ul>"
  });

  add({
   "id": "three-children-and-the-school-feast-6m",
   "chapter": "stec-infection",
   "chapterTitle": "Shiga toxin-producing E. coli (STEC/VTEC, including O157)",
   "title": "After the school feast",
   "teaser": "Three children from one class, all with bloody stools, none with fever. The parents want antibiotics, and they want them now. On the feast's menu: minced beef skewers, a little pink inside.",
   "specialty": "Child health",
   "hue": 8,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Pill Not Given",
   "diagnosis": "Shiga toxin E. coli (STEC) outbreak",
   "patient": "Boy, 6 years, 19 kg",
   "setting": "District hospital, Paro",
   "vitals": {
    "Temp": "37.3 °C",
    "Pulse": "112",
    "BP": "98/60",
    "SpO2": "98%",
    "RR": "22"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "With bloody stools most people reach for an antibiotic. Here it can do harm, because the poison attacks the kidneys days later, when the diarrhoea is already improving."
   },
   "objectives": [
    {
     "t": "Suspect STEC by blood without fever",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Leave out what harms, and give fluid early",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Watch the kidneys for two weeks, and stop the outbreak",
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
   "intro": "<p><b>Watery diarrhoea for two days, bloody since this morning.</b> <b>Violent belly cramps, no fever.</b> He passed water twice today. Two classmates have the same. Baby sister at home.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Stool: water, blood, how often; fever measured?; cramps, vomiting; urine: how often, colour; food last 10 days (minced beef, raw milk, unwashed greens), farm, animals; who else is ill; drugs given already; school, siblings, who cooks",
       "a": "<b>Bloody 8 times today; no fever measured; feast 5 days ago, skewers pink inside; a neighbour gave one loperamide capsule; mother cooks at the school.</b>",
       "k": "key",
       "min": 1,
       "why": "Two facts for the health office: the feast and the cook.",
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
       "t": "Dry? eyes, tongue, skin fold, refill, awake; belly: tender where, tense, lump (intussusception); stool with your own eyes; skin: pale, small red spots, swelling; blood pressure; weight, to compare every day",
       "a": "<b>Slightly dry, refill 2 s; belly tender lower left, soft, no lump; stool almost only blood; skin pink, no spots; weight 19 kg.</b>",
       "k": "key",
       "min": 1,
       "why": "Pale skin, red spots or less urine later on: that's the kidney illness.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Stool culture, with a request for STEC, Shigella, Salmonella and Campylobacter",
       "tier": 2,
       "tat": 2880,
       "a": "<b>Sorbitol-negative E. coli growing; sent for toxin PCR.</b>",
       "k": "key",
       "why": "If you don't write 'STEC', many laboratories don't look for it.",
       "sec": "invest"
      },
      {
       "t": "Blood count with film",
       "tier": 1,
       "tat": 20,
       "a": "<b>Hb 12.4; platelets 268,000; film normal.</b>",
       "k": "key",
       "why": "Today's normal values are the starting line, not the all-clear.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, sodium, potassium, LDH",
       "tier": 1,
       "tat": 60,
       "a": "<b>0.4 mg/dL; 136; 3.9; normal.</b>",
       "k": "key",
       "why": "Repeated daily or every other day until he's well.",
       "sec": "invest"
      },
      {
       "t": "Urine strip",
       "tier": 1,
       "tat": 5,
       "a": "<b>No blood, no protein.</b>",
       "k": "key",
       "why": "Blood in the urine is often the first sign from the kidney.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the belly",
       "tier": 2,
       "tat": 30,
       "a": "<b>Thick wall of the large bowel; no target sign.</b>",
       "k": "key",
       "why": "It excludes intussusception, the other cause of blood and cramps.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The pattern",
     "q": "Bloody stools, violent cramps, no fever, three children after the same meal. What do you suspect first?",
     "sec": "ddx",
     "teach": "BLOOD without FEVER: STEC. BLOOD with HIGH FEVER, looking ill: SHIGELLA. Attacks of screaming, vomiting, lump, < 2 years: INTUSSUSCEPTION. Weeks, weight loss: bowel inflammation. Bhutan: SHIGELLA is common, so fever or a very ill child is treated for it.",
     "options": [
      {
       "t": "STEC from undercooked beef",
       "ok": true,
       "why": "No fever, much blood, one shared meal.",
       "ref": "STEC chapter, glance, presentation, ddx"
      },
      {
       "t": "Shigella: ciprofloxacin at once for all three",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "With fever and an ill child, yes. None of that is here."
      },
      {
       "t": "Food poisoning, gone by tomorrow",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The dangerous part comes only in the second week."
      },
      {
       "t": "Worms: albendazole",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Worms don't make three children bleed on the same day."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Leave out",
     "multi": true,
     "q": "The father puts a bag of medicines on the table. What must the boy NOT get? Select all that apply.",
     "sec": "manage",
     "teach": "NOT in suspected STEC: ANTIBIOTICS (may release more toxin: kidney failure), LOPERAMIDE (keeps the toxin inside), NSAIDs (kidney). ALLOWED: ORS, food, paracetamol 15 mg/kg every 6 h. HERE: 15 × 19 = 285 mg. Zinc: usual rules under 5 years.",
     "options": [
      {
       "t": "Co-trimoxazole",
       "ok": true,
       "why": "Antibiotics may set off the kidney illness.",
       "ref": "STEC chapter, glance, pearls, qbank"
      },
      {
       "t": "Loperamide",
       "ok": true,
       "why": "It holds the toxin in the bowel, and is dangerous in children anyway.",
       "ref": "STEC chapter, glance"
      },
      {
       "t": "Ibuprofen",
       "ok": true,
       "why": "It cuts the kidney's blood flow just when it's in danger.",
       "ref": "STEC chapter, pearls, drugs"
      },
      {
       "t": "Paracetamol 285 mg for the cramps",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "This one is allowed: 15 mg/kg × 19 kg."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fluid",
     "q": "He is slightly dry and drinks little because of the cramps. What do you do?",
     "sec": "glance",
     "teach": "EARLY FLUID protects the kidney. SLIGHTLY DRY: ORS 75 mL/kg in 4 hours. HERE: 75 × 19 = 1,425 mL. DRINKS TOO LITTLE: drip with Ringer's or 0.9% saline: rest need 10 mL/kg for each % lost + daily need (1,000 + 9 × 50 = 1,450 mL/day), reviewed every few hours. NO URINE despite full circulation: STOP fluids, kidney doctor. STANDARD.",
     "options": [
      {
       "t": "Admit him, offer ORS, and start an isotonic drip early if he doesn't drink enough",
       "ok": true,
       "why": "Fluid in the first days makes severe kidney damage rarer.",
       "ref": "STEC chapter, glance, qbank, pearls; volumes STANDARD"
      },
      {
       "t": "Restrict fluids to protect the kidneys",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The opposite is right as long as he passes water."
      },
      {
       "t": "Home with cola and a pill to stop the diarrhoea",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Sugar draws more water into the bowel, and the pill keeps the toxin in."
      },
      {
       "t": "5% glucose without salt as a drip",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Sodium falls, and the brain swells."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Day seven",
     "q": "The diarrhoea is better. But he's pale and tired, with tiny red spots. Platelets 71,000, Hb 8.1, broken red cells on the film, creatinine 0.4 to 1.9. What now?",
     "sec": "complications",
     "teach": "HUS: broken red cells + LOW PLATELETS + KIDNEY FAILURE, day 5–10, just when the stool improves; in about 13% of children under 5. TODAY: child kidney unit. DIALYSIS: potassium, no urine, overload. PLATELETS only if he bleeds or before a procedure; blood if Hb < 7 (STANDARD). FITS: brain involved, intensive care. Measure BLOOD PRESSURE.",
     "options": [
      {
       "t": "Haemolytic uraemic syndrome: to the kidney unit today, measure fluids exactly, prepare for dialysis",
       "ok": true,
       "why": "Half to two thirds need dialysis for a time, and most recover.",
       "ref": "STEC chapter, scenarios, invest, qbank; dialysis share STANDARD"
      },
      {
       "t": "The diarrhoea is over, so home with iron",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The kidneys are failing now."
      },
      {
       "t": "Now the antibiotic after all",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It doesn't heal the vessels and may add to the harm."
      },
      {
       "t": "Platelets until they're normal",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They feed the clots in the small vessels."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The others",
     "q": "What happens for the class, the cook and the baby sister?",
     "sec": "scenarios",
     "teach": "NOTIFY the health office TODAY: more than one case from one meal = OUTBREAK. KEEP the leftovers, samples. SOAP and water: alcohol gel isn't enough. Out of school and kitchen: at least 48 h after the last loose stool; UNDER 5s and FOOD HANDLERS until 2 negative stools (STANDARD). MINCED MEAT: cooked through, no pink, 70 °C.",
     "options": [
      {
       "t": "Notify today, trace the feast's meat, keep small children and the cook away until their stools are clear, soap for all",
       "ok": true,
       "why": "One call today prevents the fourth child.",
       "ref": "STEC chapter, scenarios (nursery outbreak), glance (exclude); times STANDARD"
      },
      {
       "t": "Antibiotics for the whole class as a precaution",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It could turn mild illness into kidney failure."
      },
      {
       "t": "Say nothing, so that the school doesn't get into trouble",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The same meat is on tomorrow's menu."
      },
      {
       "t": "Only test those who are bleeding",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Those without blood spread it too, the cook above all."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>The medicine you leave out.</b></li><li>Bloody stools without fever after minced beef: think of STEC, and write it on the stool form.</li><li>No antibiotic, no loperamide, no ibuprofen. Fluids early.</li><li>Pale, red spots, little urine on days 5 to 10: haemolytic uraemic syndrome, kidney unit today.</li><li>Notify the outbreak. Cook minced meat until nothing is pink.</li></ul>"
  });

  add({
   "id": "the-pump-and-the-missing-point-66f",
   "chapter": "heparin-therapy",
   "chapterTitle": "Heparin therapy: unfractionated heparin and LMWH dosing and monitoring",
   "title": "The pump that ran too fast",
   "teaser": "She came with a clot in the lung and weak kidneys. At half past five in the morning, the nurse sees fresh blood in the urine bag. The heparin pump reads 100 mL an hour. It should read 10.",
   "specialty": "High-risk medicines",
   "hue": 0,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Protamine by the Clock",
   "diagnosis": "Heparin overdose from a tenfold pump error, during treatment for pulmonary embolism",
   "patient": "Woman, 66 years, 56 kg",
   "setting": "High-dependency unit, JDWNRH",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "104",
    "BP": "112/68",
    "SpO2": "94%",
    "RR": "20"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Heparin saves lives and is among the drugs with the most dangerous errors. Whoever can calculate dose and antidote in two minutes keeps calm when the pump is wrong."
   },
   "objectives": [
    {
     "t": "Choose the heparin by the kidney",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Calculate bolus, rate and pump setting",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop, reverse and restart safely after an overdose",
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
   "intro": "<p><b>Clot in the lung since last evening; kidney clearance 22 mL/min.</b> <b>Heparin drip overnight.</b> Since 05:30 blood in the urine and at the drip site. Awake, no headache.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Exactly when was the pump changed, by whom, to what?; total units given; last aPTT; bleeding: where, headache, vision, belly, back pain; stool; earlier bleeding, stroke, operation; aspirin; fish allergy, earlier protamine or protamine insulin; weight: measured or guessed",
       "a": "<b>New bag at 05:00, pump set to 100 mL/h instead of 10; stopped at 05:36; no headache, no back pain; no fish allergy; never had protamine; weighed: 56 kg.</b>",
       "k": "key",
       "min": 1,
       "why": "36 minutes at ten times the rate: write it down to the minute.",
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
       "t": "Awake, speech, arms, pupils (brain bleed); drip sites, gums, urine, stool; belly and flanks: tense, bruise; pulse, pressure every 10 min; lungs; legs; pump, line and label with your own eyes",
       "a": "<b>Fully awake, no weakness; oozing at the drip site; urine red, no clots; belly soft; pump display 100 mL/h.</b>",
       "k": "key",
       "min": 1,
       "why": "Read the pump yourself. What it says isn't always what the chart says.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "aPTT, at once",
       "tier": 1,
       "tat": 30,
       "a": "<b>Over 180 seconds (control 30).</b>",
       "k": "key",
       "why": "The target is about 1.5 to 2.5 times the control: 45 to 75 seconds.",
       "sec": "invest"
      },
      {
       "t": "Blood count",
       "tier": 1,
       "tat": 20,
       "a": "<b>Hb 11.2 (11.6 yesterday); platelets 204,000.</b>",
       "k": "key",
       "why": "The starting value also for the platelet fall between days 5 and 10.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, potassium",
       "tier": 1,
       "tat": 60,
       "a": "<b>2.1 mg/dL, clearance 22 mL/min; potassium 5.0.</b>",
       "k": "key",
       "why": "Heparin can raise potassium, especially with weak kidneys.",
       "sec": "invest"
      },
      {
       "t": "CT of the head, to be safe",
       "tier": 2,
       "tat": 30,
       "a": "<b>Not needed: no headache, no deficit.</b>",
       "k": "key",
       "why": "At the slightest headache or drowsiness: at once.",
       "sec": "invest"
      },
      {
       "t": "Group and crossmatch",
       "tier": 1,
       "tat": 45,
       "a": "<b>Two units ready.</b>",
       "k": "key",
       "why": "Have blood ready before it's urgent.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Last evening",
     "q": "Back to the start: clot in the lung, stable, 56 kg, clearance 22 mL/min. Why did the team choose the drip, and not enoxaparin 60 mg twice daily?",
     "sec": "glance",
     "teach": "CLEARANCE < 30: ENOXAPARIN builds up. Either 1 mg/kg ONCE daily with anti-Xa check, or UNFRACTIONATED heparin as a drip. UFH also if: procedure soon, high bleeding risk, unstable. Advantage: gone in hours (half-life 60–90 min), full antidote. Disadvantage: pump, aPTT every 6 h, ERRORS.",
     "options": [
      {
       "t": "Enoxaparin builds up when the kidneys are weak. The drip leaves within hours and can be reversed",
       "ok": true,
       "why": "Below 30 mL/min that counts more than comfort.",
       "ref": "Heparin chapter, glance, scenarios (PE, CrCl 20), subtitle"
      },
      {
       "t": "Because the drip always works better",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "With healthy kidneys enoxaparin is simpler and just as good."
      },
      {
       "t": "Because enoxaparin isn't used for clots in the lung",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It's the usual treatment when the kidneys work."
      },
      {
       "t": "Because the drip needs no blood tests",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It needs one every six hours until it's right."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sum",
     "q": "She weighs 56 kg. The heparin bag holds 100 units per mL. Which start was right?",
     "sec": "drugs",
     "teach": "CLOT: bolus 80 units/kg, then 18 units/kg/h. HERE: 80 × 56 = 4,480 units (about 4,500); 18 × 56 = 1,008 units/h (about 1,000). PUMP at 100 units/mL: 1,000 ÷ 100 = 10 mL/h. HEART ATTACK is less: 60 units/kg (max 4,000), then 12 units/kg/h (max 1,000/h). TWO people calculate, ONE aloud.",
     "options": [
      {
       "t": "Bolus 4,500 units, then 1,000 units an hour, so 10 mL/h",
       "ok": true,
       "why": "80 × 56 and 18 × 56, then divide by 100 for the pump.",
       "ref": "Heparin chapter, subtitle, glance (80 + 18)"
      },
      {
       "t": "Bolus 4,500 units, then 10,000 units an hour, so 100 mL/h",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "This is the very error of 05:00: one zero too many."
      },
      {
       "t": "Bolus 45,000 units",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times the bolus. Such vials do lie in the cupboard."
      },
      {
       "t": "No bolus, 5,000 units under the skin twice daily",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "That prevents clots. It doesn't treat one."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "05:36. Pump stopped. In the last 2 hours she received about 1,400 units at the right rate, then 6,000 in 36 minutes. She bleeds. How much protamine?",
     "sec": "drugs",
     "teach": "PROTAMINE: 1 mg per 100 units given in the last 2–3 HOURS, MAXIMUM 50 mg, SLOW into the vein over 10 min. HERE: about 7,400 units ÷ 100 = 74 mg, so the maximum: 50 mg. aPTT after 15 min. WATCH: pressure, rash, wheeze (fish allergy, earlier protamine). TOO MUCH protamine makes you bleed too. ENOXAPARIN: only ~60% reversed.",
     "options": [
      {
       "t": "50 mg slowly over ten minutes, with adrenaline ready, aPTT after 15 minutes",
       "ok": true,
       "why": "The sum says 74, the limit says 50.",
       "ref": "Heparin chapter, subtitle (protamine 1 mg per 100 units, max 50 mg); rate STANDARD"
      },
      {
       "t": "500 mg at once",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Ten times the limit: pressure falls, and she bleeds more."
      },
      {
       "t": "Vitamin K 10 mg",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It works against warfarin, not against heparin."
      },
      {
       "t": "Nothing: it wears off by itself",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "In a patient without bleeding, yes. She's bleeding."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Restart",
     "q": "Two hours later: no more bleeding, aPTT 38 seconds, haemoglobin stable. The clot is still in the lung. What do you do?",
     "sec": "manage",
     "teach": "AFTER AN OVERDOSE: bleeding stopped, aPTT < 1.5–2 × control: restart WITHOUT bolus, at the right rate, aPTT after 6 h and 6 h after each change; twice in range: daily. BLEEDING goes on or in the brain: no heparin, discuss a filter in the great vein. PLATELETS every 2–3 days from day 4 to 14: a fall > 50% = HIT, stop ALL heparin.",
     "options": [
      {
       "t": "Restart without a bolus at 10 mL/h, checked by two people, aPTT in six hours",
       "ok": true,
       "why": "Without treatment the next clot can kill her.",
       "ref": "Heparin chapter, subtitle (aPTT 6 h), manage; restart STANDARD"
      },
      {
       "t": "Never heparin again",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The error was the pump, not the drug."
      },
      {
       "t": "New bolus of 4,500 units first",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Straight after a bleed it's too much."
      },
      {
       "t": "Enoxaparin 60 mg twice daily, as it needs no pump",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "With this kidney it builds up, and only part can be reversed."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The error",
     "multi": true,
     "q": "The nurse is crying. What happens today? Select all that apply.",
     "sec": "overview",
     "teach": "AFTER an error: 1 patient safe. 2 TELL patient and family openly, today: what happened, what we're doing, sorry. 3 REPORT without blame. 4 FIX the system: one standard mix (100 units/mL), upper limit on the pump, TWO people at each start and bag change, rate in mL/h AND units/h on the label. 5 Look after the colleague.",
     "options": [
      {
       "t": "Tell the patient and her daughter openly what happened",
       "ok": true,
       "why": "They'll find out anyway. From you it's trust.",
       "ref": "Open disclosure STANDARD; heparin chapter, overview (high-risk medicine)"
      },
      {
       "t": "Report the event, and set an upper limit on all heparin pumps",
       "ok": true,
       "why": "The next tired night is coming.",
       "ref": "Medication safety STANDARD"
      },
      {
       "t": "From today two people check every start and every new bag",
       "ok": true,
       "why": "It was the change of bag at 05:00, not the prescription.",
       "ref": "Medication safety STANDARD"
      },
      {
       "t": "Dismiss the nurse, and the matter is closed",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The next nurse has the same pump without a limit."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>One zero.</b></li><li>Clearance under 30: heparin drip, or enoxaparin once daily with anti-Xa.</li><li>Clot: 80 units/kg, then 18 units/kg an hour. Convert to mL/h aloud, two people.</li><li>Bleeding: stop the pump, protamine 1 mg per 100 units of the last two to three hours, at most 50 mg, slowly.</li><li>Tell the patient, report it, limit the pump.</li></ul>"
  });
})();
