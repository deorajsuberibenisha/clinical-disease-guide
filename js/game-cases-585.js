/* Clinical Quest cases, set 585 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "gout-at-nineteen-24m",
   "chapter": "adtkd",
   "chapterTitle": "Autosomal dominant tubulointerstitial kidney disease (ADTKD)",
   "title": "Gout at nineteen",
   "teaser": "He's 24 and has had gout for five years. 'From the beer,' it says in the file. He doesn't drink. His father had gout at twenty, and then a machine at 42. The grandmother 'swelled up and died'. Creatinine 1.9, urine clean. 'Clean urine is a good thing,' says the houseman. Here it's the clue.",
   "specialty": "Kidney and genes",
   "hue": 192,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Draws the Family Tree",
   "diagnosis": "Inherited kidney disease with early gout (ADTKD, uromodulin)",
   "patient": "Man, 24 years, 64 kg",
   "setting": "Medical outpatient, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "72",
    "BP": "126/78",
    "SpO2": "99%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Kidneys that fall ill usually leave traces: blood, protein, high pressure. This one falls ill silently. A protein folds wrongly, gets stuck in the fine tubes, and they scar over decades. The only loud thing about it is the big toe. Gout before thirty is therefore not a question of beer but a question about the father. And at the end of the case someone wants to donate a kidney, out of love, and must be stopped."
   },
   "objectives": [
    {
     "t": "Take gout in a young person as a sign from the kidney",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Draw a family tree and choose the gene test instead of a needle",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat gout safely, and protect the wrong donor",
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
   "intro": "<p><b>Gout attacks since 19; creatinine 1.9.</b> <b>Urine without blood or protein.</b> Gets up twice a night to pass water. Takes diclofenac for every attack.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "AGE at the first attack; joints; ara, meat, water tablets; FAMILY over three generations: gout, dialysis, 'swelled up', sudden death, diabetes young; night urine, thirst, bed-wetting as a child; blood in the urine, foam; stones; hearing, eyes (Alport); cysts; PAINKILLERS, HERBS (aristolochia), lead; infections; growth; anaemia as a child",
       "a": "<b>Father: gout at 20, dialysis at 42; aunt: gout, creatinine high; grandmother died at 50 'swollen'; bed-wetting till 9; diclofenac about 60 tablets a year.</b>",
       "k": "key",
       "min": 1,
       "why": "Three generations, each time half of the children: that's a dominant inheritance, drawn with a biro.",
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
       "t": "Pressure; lumps on toe, elbow, EAR; joint today; oedema; belly: big kidneys?; hearing; eyes; height; pale; skin; heart, lungs; bladder",
       "a": "<b>Two small gout lumps on the ear; pressure 126/78; no swelling; kidneys not felt; hearing normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Pressure normal at creatinine 1.9: unusual. In kidney illnesses of the filters it's nearly always high.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Creatinine, eGFR",
       "tier": 1,
       "tat": 60,
       "a": "<b>1.9: eGFR 49.</b>",
       "k": "key",
       "why": "At 24 it should be over 100. Half is gone.",
       "sec": "invest"
      },
      {
       "t": "Uric acid in the blood, and how much comes out with the urine",
       "tier": 1,
       "tat": 1440,
       "a": "<b>10.4; only 3% is excreted (normal 6–12).</b>",
       "k": "key",
       "why": "The kidney's holding uric acid back, much more than fits with eGFR 49. That's the fault, not the beer.",
       "sec": "invest"
      },
      {
       "t": "Urine: strip, protein, microscope",
       "tier": 1,
       "tat": 30,
       "a": "<b>Protein trace, no blood, no casts.</b>",
       "k": "key",
       "why": "Clean and still broken: the fault's in the tubes, not in the filter.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound",
       "tier": 1,
       "tat": 20,
       "a": "<b>Both kidneys slightly small, bright; two tiny cysts at the edge of the marrow.</b>",
       "k": "key",
       "why": "No big cyst kidneys, no blockage.",
       "sec": "invest"
      },
      {
       "t": "Gene test UMOD, MUC1, REN, HNF1B (abroad)",
       "tier": 3,
       "tat": 30240,
       "a": "<b>UMOD changed.</b>",
       "k": "key",
       "why": "The name of the protein. MUC1 needs a special test: 'normal' doesn't rule it out.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "From the beer?",
     "q": "Gout at 19, father at 20, creatinine 1.9, clean urine. What do you think?",
     "sec": "glance",
     "teach": "GOUT < 30 (woman < 50): look for a CAUSE: KIDNEY, enzyme (Lesch–Nyhan: child, self-injury), blood illness, lead, ciclosporin/water tablets. KIDNEY ill + urine CLEAN + family = ADTKD (UMOD gout; MUC1 only kidney; REN: anaemic child, potassium high, pressure low; HNF1B: cysts + diabetes). ALPORT: BLOOD + hearing. CYST kidneys: big.",
     "options": [
      {
       "t": "An inherited illness of the kidney tubes: family tree and gene test",
       "ok": true,
       "why": "The big toe told of the kidney.",
       "ref": "ADTKD chapter, glance (family CKD, bland urine, early gout), subtitle (UMOD: hyperuricaemia with gout)"
      },
      {
       "t": "The beer and the meat",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He doesn't drink, and he's 24."
      },
      {
       "t": "High pressure has damaged the kidneys",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It's 126/78, without a tablet."
      },
      {
       "t": "Wait until the urine shows something",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It never will. It isn't that sort of illness."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Needle into the kidney?",
     "q": "The colleague has booked a kidney sample. What do you say?",
     "sec": "invest",
     "teach": "BIOPSY here: shows only 'scars between the tubes': no name, but bleeding risk. BETTER: GENE test (blood). BIOPSY yes: blood + protein, quick worsening, systemic illness, unclear. TEST negative (in ~half): family tree + clinic are enough for 'suspected ADTKD'. BEFORE the test: talk: insurance, job, siblings, children, right not to know.",
     "options": [
      {
       "t": "'Cancel it: it would only say scar. A blood test for the genes gives us the name'",
       "ok": true,
       "why": "A tube of blood instead of a hole.",
       "ref": "ADTKD chapter, subtitle (genetic testing; kidney biopsy should be avoided), glance"
      },
      {
       "t": "'Yes, we need to be sure'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It'd bleed and wouldn't make you surer."
      },
      {
       "t": "'CT with contrast instead'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Nothing to see, and contrast for half a kidney."
      },
      {
       "t": "'Prednisolone on trial'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "There's no inflammation here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Gout, but kidney-friendly",
     "multi": true,
     "q": "64 kg, eGFR 49, twelve attacks a year. How do you treat the gout now? Select all that apply.",
     "sec": "drugs",
     "teach": "NO MORE NSAID (diclofenac!). ATTACK: COLCHICINE 0.5 mg × 1–2/day (eGFR 30–60; not with clarithromycin) or PREDNISOLONE 30 mg × 5 days. LONG-TERM: ALLOPURINOL: HLA-B*58:01 first (Asians!); start eGFR-adapted 50–100 mg, + 50–100 every 4 weeks, goal uric acid < 6 (lumps < 5). COVER 3–6 months colchicine 0.5. RASH/fever: STOP. FEBUXOSTAT instead.",
     "options": [
      {
       "t": "Throw the diclofenac away, and explain why",
       "ok": true,
       "why": "Sixty tablets a year on half a kidney.",
       "ref": "ADTKD chapter, manage (gout; CKD care); NSAID avoidance STANDARD (KDIGO)"
      },
      {
       "t": "Allopurinol from 100 mg, slowly up until uric acid is under 6, after the HLA-B*58:01 test if it's available",
       "ok": true,
       "why": "'If a rash comes: stop and come at once.'",
       "ref": "ADTKD chapter, subtitle (allopurinol or febuxostat for gout), drugs; dosing STANDARD (ACR 2020)"
      },
      {
       "t": "For an attack prednisolone 30 mg for five days, or a little colchicine",
       "ok": true,
       "why": "Quick, and it leaves the kidney in peace.",
       "ref": "Gout in CKD STANDARD (ACR 2020/KDIGO 2024); ADTKD chapter, manage"
      },
      {
       "t": "Allopurinol 600 mg from tomorrow",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "At eGFR 49 that invites the worst of all rashes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Out of love",
     "q": "The father's on dialysis. The son's sister, 27, healthy, gout never: 'Take my kidney for him.' Her creatinine's 0.9. What do you say?",
     "sec": "populations",
     "teach": "EACH child: 50%. CREATININE normal at 27 rules out NOTHING. DONOR from the family ONLY after a GENE test for the KNOWN fault: she has it → would lose her own reserve + he'd get an ill kidney. HASN'T: ideal donor. GENE unknown: rather not a relative < 40–50. HE himself: transplant best, illness DOESN'T come back in the new kidney. TIME: before dialysis.",
     "options": [
      {
       "t": "'What a gift. But first the gene test: if you've got the fault too, you'd both lose. If not, you're the best donor there is'",
       "ok": true,
       "why": "The test came back clean. The father now gets up at night to pass water, and is delighted about it.",
       "ref": "ADTKD chapter, glance (genetically test any related living donor), subtitle (donors must be genetically tested)"
      },
      {
       "t": "'Your creatinine's fine, we'll start on Monday'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A normal creatinine at 27 rules nothing out."
      },
      {
       "t": "'Relatives are never allowed'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Half of them are healthy."
      },
      {
       "t": "'A kidney wouldn't last long in him'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The illness doesn't return in the new one."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Twenty more years",
     "q": "What do you tell the 24-year-old when he asks: 'And me? The machine at 42 too?'",
     "sec": "followup",
     "teach": "RANGE: 30–70 years, differs within the same family. NO tablet against the fault yet. SLOW it: no NSAIDs, no doubtful HERBS, pressure < 130/80, no smoking, enough water, no strict low-salt diet and WATER tablets only if really needed (this kidney already loses salt, and uric acid climbs), SGLT2 blocker talk. EVERY 6 months: creatinine, uric acid, Hb, potassium, vitamin D. eGFR < 20: TRANSPLANT list BEFORE the machine. CHILD wish: 50%, advice.",
     "options": [
      {
       "t": "'Perhaps, perhaps much later. We know it early, so we'll plan a new kidney before you ever need a machine. And there's a lot you can do until then'",
       "ok": true,
       "why": "He wrote down 'before the machine' and underlined it twice.",
       "ref": "ADTKD chapter, subtitle (kidney failure typically at 30–70 years; transplant), manage; CKD care STANDARD (KDIGO 2024); salt and water tablets STANDARD (ADTKD review 2023)"
      },
      {
       "t": "'Yes, like your father'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Nobody can know that today."
      },
      {
       "t": "'No, today we can cure it'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "That would be nice, and it's untrue."
      },
      {
       "t": "'Come back when you're swollen'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "That's how the grandmother did it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Draws the family tree.</b></li><li>Gout before thirty: check the kidney, and ask about father and grandmother.</li><li>Kidney ill, urine clean, several generations: inherited illness of the tubes. Gene test, not a needle.</li><li>No NSAIDs. Allopurinol slowly, after the HLA test.</li><li>Donors from the family only after a gene test. And plan the transplant before the machine.</li></ul>"
  });

  add({
   "id": "the-tea-for-the-joints-61f",
   "chapter": "upper-tract-urothelial-carcinoma",
   "chapterTitle": "Upper tract urothelial carcinoma (UTUC)",
   "title": "The tea for the joints",
   "teaser": "Red water in the pot, three times, without pain. 'Bladder infection,' then again, then the third time. The camera in the bladder: clean. 'So it's all right.' Nobody asks where the blood comes from if not from there. And nobody asks what's in the tea she's been drinking for her knees for six years.",
   "specialty": "Kidney and cancer",
   "hue": 12,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Climbs up from the Bladder",
   "diagnosis": "Cancer in the renal pelvis (upper tract urothelial carcinoma) after aristolochic acid",
   "patient": "Woman, 61 years, 54 kg",
   "setting": "Urology clinic, JDWNRH",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "84",
    "BP": "138/84",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Urine has a long way to go: kidney, funnel, a thin tube, bladder. All of it's lined with the same skin. If it bleeds and the bladder's clean, the search isn't over, it's only just begun, one floor up. And if the kidneys are small and scarred as well, one should ask about herbs. There's a plant that ruins kidneys and makes cancer at the same time. It's in some teas."
   },
   "objectives": [
    {
     "t": "Follow painless blood upwards to its source",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Recognise the plant poison and what it does",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Weigh the kidney against the cancer, and watch the rest",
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
   "intro": "<p><b>Three times red urine without pain in five months, worm-like clots.</b> <b>Bladder camera clean, urine culture empty twice.</b> Creatinine 1.6, anaemic. Never smoked.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "COLOUR: whole stream, painless?, CLOTS: round (bladder) or worm-shaped (from the tube above)?; flank pain; fever; stones; HERBS: name, packet, how long, from whom (slimming, joints, birth); SMOKING, doma; dye/leather/rubber work; CYCLOPHOSPHAMIDE, radiation, phenacetin; FAMILY: bowel, womb cancer < 50 (LYNCH); TB; weight, bones; blood thinner; periods (really from the urine?)",
       "a": "<b>Worm-shaped clots; 'joint tea' bought at a market abroad, twice a day for six years; no smoking; no cancer in the family; 4 kg lost.</b>",
       "k": "key",
       "min": 1,
       "why": "Worm-shaped: poured in a mould of 3 mm, the tube between kidney and bladder.",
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
       "t": "Flank: lump, tapping pain; belly; bladder; vagina/womb (source!); pale; nodes, liver; legs; pressure; weight; bones; lungs",
       "a": "<b>Slight tapping pain on the left; no lump; womb normal; pale; no nodes.</b>",
       "k": "key",
       "min": 1,
       "why": "A dull pressure on the left: the tube's partly blocked by clots or tumour.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT with contrast in three phases (kidney, tubes), after weighing up the 1.6",
       "tier": 2,
       "tat": 60,
       "a": "<b>Lump of 2.8 cm in the left kidney pelvis, a gap in the contrast; kidney congested; both kidneys small.</b>",
       "k": "key",
       "why": "A gap that lights up with contrast isn't a stone. Fluids beforehand, eGFR 36: allowed, as it decides.",
       "sec": "invest"
      },
      {
       "t": "Cells in the urine, 3 samples",
       "tier": 1,
       "tat": 2880,
       "a": "<b>Badly deformed cells.</b>",
       "k": "key",
       "why": "Bladder clean + bad cells = they come from above.",
       "sec": "invest"
      },
      {
       "t": "Camera up through the tube with a sample",
       "tier": 3,
       "tat": 4320,
       "a": "<b>High-grade cancer; right side clean.</b>",
       "k": "key",
       "why": "Before a kidney comes out one wants a proof. And a look at the other side.",
       "sec": "invest"
      },
      {
       "t": "Haemoglobin, eGFR, calcium, liver",
       "tier": 1,
       "tat": 60,
       "a": "<b>9.1; 36; normal; normal.</b>",
       "k": "key",
       "why": "Anaemic beyond the blood loss: the plant ruins the makers of the blood hormone too.",
       "sec": "invest"
      },
      {
       "t": "The tea to the drug laboratory",
       "tier": 2,
       "tat": 10080,
       "a": "<b>Aristolochic acid found.</b>",
       "k": "key",
       "why": "One packet explains three things: kidney, anaemia, cancer.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'All clean'",
     "q": "Red urine without pain, bladder camera clean, no germs. Are you finished?",
     "sec": "glance",
     "teach": "PAINLESS visible blood > 40–45 = CANCER until disproved: BLADDER + KIDNEY + TUBES: CAMERA + CT urography. 'INFECTION' with empty culture/3 × = wrong. WORM clots = from above. STILL nothing: cells, camera above, kidney filters (protein, casts, deformed cells), TB (sterile pus). BLOOD thinner is no excuse. ALSO invisible blood > 60 + burning.",
     "options": [
      {
       "t": "No: CT of kidneys and tubes, and look for cells in the urine",
       "ok": true,
       "why": "The blood had to come from somewhere.",
       "ref": "Upper tract urothelial carcinoma chapter, glance (visible haematuria: CT urography), presentation"
      },
      {
       "t": "Yes, come back if it's red again",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It would already be the fourth time."
      },
      {
       "t": "A fourth antibiotic",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "That's a drug for empty cultures."
      },
      {
       "t": "Tranexamic acid",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It stops the sign, not the cause, and clots block the tube."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The packet",
     "q": "Aristolochic acid in the tea. What does it mean, for her and for others?",
     "sec": "overview",
     "teach": "ARISTOLOCHIA ('Guan Mu Tong', 'Fang Ji' mixed up, birthwort): KIDNEY scars (creatinine rises for YEARS after stopping), ANAEMIA early, CANCER of the upper tract in up to 40–45%, also years later, BOTH sides, bladder. STOP today. REPORT + sample: drug authority. OTHER drinkers: creatinine, urine, ultrasound. gSo-ba Rig-pa's own tested medicines ≠ market packet.",
     "options": [
      {
       "t": "Stop it today, send the packet to the drug authority, and look for everybody who drinks it",
       "ok": true,
       "why": "Her sister had brought it too. Creatinine 1.4.",
       "ref": "Upper tract urothelial carcinoma chapter, bt note (ask about herbal remedies: aristolochic acid), subtitle (risk factors)"
      },
      {
       "t": "Herbs are harmless, it was chance",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "This one's among the proven causes of cancer."
      },
      {
       "t": "Drink half of it",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "That's still half a poison every day."
      },
      {
       "t": "Forbid all traditional medicine",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It's about one plant, not about a whole art of healing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Kidney or cancer?",
     "q": "High-grade, 2.8 cm, kidney congested, eGFR 36. What's the plan?",
     "sec": "conflicts",
     "teach": "HIGH risk (high-grade, > 2 cm, congested, invades): out with KIDNEY + TUBE + CUFF of bladder (leaving the tube = recurrence); then MITOMYCIN ONCE into the bladder within days: fewer relapses. CHEMO beforehand would be CISPLATIN, and that needs eGFR ≥ 50 (split dose ≥ 45): at 36 NOT for her; carboplatin isn't given beforehand. AFTERWARDS eGFR ~20–25: no platinum at all (carboplatin needs ≥ 30): DIALYSIS plan, fistula, talk. LOW risk (small, low-grade): laser, kidney stays.",
     "options": [
      {
       "t": "Decide together with kidney and cancer doctors: kidney with tube and bladder cuff out, no cisplatin beforehand because eGFR 36 is too low for it, and prepare her for the kidney loss",
       "ok": true,
       "why": "At 36 the strongest medicine is too hard on her kidneys. So the operation comes first.",
       "ref": "Upper tract urothelial carcinoma chapter, glance (nephroureterectomy with a single bladder instillation; platinum chemotherapy), subtitle; kidney limits for platinum STANDARD (EAU upper tract guideline)"
      },
      {
       "t": "Only take out the kidney, leave the tube",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The rest of the lining would go on growing cancer."
      },
      {
       "t": "Laser it and hope",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "High-grade and congested: too much for that."
      },
      {
       "t": "Nothing, because of the kidney",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The cancer won't wait for the eGFR."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The day before",
     "multi": true,
     "q": "She's having the operation tomorrow. What must have been discussed or done? Select all that apply.",
     "sec": "followup",
     "teach": "BLOOD: 9.1: IRON beforehand if low, no EPO (active cancer, treated for cure), 2 units ready. KIDNEY afterwards: nobody promises 'one's enough'. NO NSAID, no gentamicin, contrast sparing. SIDE marked. CLOTS: enoxaparin adjusted (eGFR < 30: 20 mg). ARM saved for a fistula (no drips left forearm). LYNCH questions. BLADDER afterwards: in 1 of 3–2 cancer: camera 3 months, then regularly. RIGHT side too: CT/cells for life.",
     "options": [
      {
       "t": "Tell her honestly that the remaining kidney is weak and dialysis is possible",
       "ok": true,
       "why": "She'd rather have known it before than after.",
       "ref": "Upper tract urothelial carcinoma chapter, manage (risk-adapted surgery); CKD planning STANDARD (KDIGO)"
      },
      {
       "t": "Mark the side together with her on the skin",
       "ok": true,
       "why": "Left. She said it herself, aloud.",
       "ref": "Surgical safety STANDARD (WHO checklist)"
      },
      {
       "t": "Plan bladder cameras and check-ups of the right side for years",
       "ok": true,
       "why": "The whole lining drank the tea.",
       "ref": "Upper tract urothelial carcinoma chapter, glance (survey the bladder), patho (field change)"
      },
      {
       "t": "Diclofenac into the drip for the pain afterwards",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "On a single tired kidney."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another family tree",
     "q": "Man, 52, the same cancer, no tea, never smoked. His mother had womb cancer at 45, his brother bowel cancer at 44. What do you do?",
     "sec": "populations",
     "teach": "LYNCH: 3 relatives, 2 generations, 1 < 50: bowel, WOMB, upper tract, ovary, stomach. TUMOUR stain (MMR/MSI) → gene test. HE: COLONOSCOPY every 1–2 years. FAMILY: siblings, children from 25 (or 5–10 years before the youngest). WOMEN: womb/ovary advice. MEDICINE: immunotherapy works especially well. ASPIRIN discussed. EVERY upper tract cancer < 65: think of it.",
     "options": [
      {
       "t": "Think of Lynch syndrome: have the tumour stained, gene test, colonoscopy for him and his relatives",
       "ok": true,
       "why": "A cancer in the kidney tube can save a sister's bowel.",
       "ref": "Upper tract urothelial carcinoma chapter, glance (screen for Lynch syndrome), subtitle (commonest extracolonic site after endometrium)"
      },
      {
       "t": "Bad luck in the family",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Three times the same luck under fifty."
      },
      {
       "t": "Only the bowel of the brother is checked",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He's already ill. It's about those who are healthy."
      },
      {
       "t": "CT every month for everyone",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Radiation for people who need a camera."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Climbs up from the bladder.</b></li><li>Painless red urine: cancer until disproved. If the bladder's clean, look higher: CT of kidneys and tubes.</li><li>Worm-shaped clots come from above. 'Infection' with an empty culture isn't one.</li><li>Always ask about herbs. Aristolochic acid destroys the kidney and causes cancer. Report the packet.</li><li>Early womb or bowel cancer in the family: Lynch. And check the bladder for years.</li></ul>"
  });

  add({
   "id": "gums-like-peeling-paint-72f",
   "chapter": "mucous-membrane-pemphigoid",
   "chapterTitle": "Mucous membrane pemphigoid (including ocular cicatricial pemphigoid)",
   "title": "Gums like peeling paint",
   "teaser": "The dentist says: periodontitis. The eye doctor says: dry eyes. The throat doctor hasn't been asked, because who'd tell him that her voice has been rough since the summer. She pulls her lower lid down with her finger, and there you see it: a small rope between lid and eyeball that wasn't there last year.",
   "specialty": "Skin and eyes",
   "hue": 322,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Pulls the Lid Down",
   "diagnosis": "Mucous membrane pemphigoid with eye involvement",
   "patient": "Woman, 72 years, 50 kg",
   "setting": "Dermatology clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "76",
    "BP": "134/80",
    "SpO2": "97%",
    "RR": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "This illness makes blisters where there's no skin: in the mouth, eye, throat. You never see the blister, it bursts at once; you see what's left: raw places. In the mouth that hurts. In the eye it hardly hurts, and that's the treacherous part, because there every small wound heals with a scar, and the scar pulls the lid to the eyeball until nothing moves any more. The mouth cries, the eye goes silent."
   },
   "objectives": [
    {
     "t": "Connect gums, eyes and voice",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Take the sample in the right way beside the sore",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat for the eye, not for the mouth",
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
   "intro": "<p><b>Raw, bleeding gums for a year; can hardly eat chilli.</b> <b>Red eyes with a feeling of sand, for eight months.</b> Hoarse since the summer. Skin clear.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "MOUTH: gums/cheek, peels off?, eating, weight; EYE: sand, red, eyelashes scratching, sight; HOARSE, short of breath, noise; SWALLOWING; nose crusts/bleeds; sore below, burning urine; skin blisters, scars on the head; MEDICINES: penicillamine, GLIPTINS (vildagliptin!), glaucoma drops for years; cancer signs; G6PD, liver; diabetes; dentures",
       "a": "<b>Skin of the gums comes off with the toothbrush; swallowing solid food sticks sometimes; vildagliptin for three years; no weight loss; lashes were pulled out twice.</b>",
       "k": "key",
       "min": 1,
       "why": "A gliptin for three years: can set off this family of illnesses. Stop it.",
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
       "t": "GUMS: red, raw, skin strips off; cheeks: white lace (lichen)?; EYE: pull lower lid DOWN + look up: ropes?, depth of the pouch, lashes inwards, cornea; both; nose; THROAT with a camera; skin whole, scalp; genitals; nodes; breast",
       "a": "<b>Gums raw to the edge; left lid pouch half as deep, two ropes; three lashes scratching; cornea still clear; skin without blisters.</b>",
       "k": "key",
       "min": 1,
       "why": "Two ropes = stage with scars. From now on the eye sets the pace, not the mouth.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sample from the EDGE beside the sore, one piece into formalin, one into special transport fluid",
       "tier": 2,
       "tat": 10080,
       "a": "<b>Split under the skin; a line of IgG and C3 along the base.</b>",
       "k": "key",
       "why": "From the sore itself nothing would've been left to see. The line proves it.",
       "sec": "invest"
      },
      {
       "t": "Antibodies in the blood (BP180, laminin 332)",
       "tier": 3,
       "tat": 20160,
       "a": "<b>BP180 weak; laminin 332 negative.</b>",
       "k": "key",
       "why": "If laminin 332 is positive: look for cancer thoroughly.",
       "sec": "invest"
      },
      {
       "t": "Throat camera",
       "tier": 1,
       "tat": 15,
       "a": "<b>Raw spot on the lid of the voice box, no narrowing.</b>",
       "k": "key",
       "why": "The third place. A scar there would take her air.",
       "sec": "invest"
      },
      {
       "t": "G6PD, blood count, liver, hepatitis B, TB test",
       "tier": 1,
       "tat": 2880,
       "a": "<b>All normal; negative.</b>",
       "k": "key",
       "why": "Before dapsone and before strong brakes on the defence.",
       "sec": "invest"
      },
      {
       "t": "Sugar on another medicine",
       "tier": 1,
       "tat": 1440,
       "a": "<b>HbA1c 7.0% on metformin.</b>",
       "k": "key",
       "why": "The gliptin's replaceable. The eye isn't.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Three rooms, one owner",
     "q": "Gums peel off, ropes in the eye, voice rough. What's the thought?",
     "sec": "glance",
     "teach": "OLD + GUMS raw (peeling) + red EYE with ROPES = mucous membrane PEMPHIGOID until disproved. OTHERS: LICHEN planus (white lace), PEMPHIGUS (younger, deep pain, skin blisters burst; line between cells), STEVENS–JOHNSON earlier, trachoma (upper lid), old chemical burn, rosacea, glaucoma drops. GUMS: gliptin? TOOTH plaque alone doesn't peel.",
     "options": [
      {
       "t": "Mucous membrane pemphigoid: sample beside the sore, eye and throat doctors this week",
       "ok": true,
       "why": "Three doctors, and now one name.",
       "ref": "Mucous membrane pemphigoid chapter, glance (desquamative gingivitis and chronic conjunctivitis with adhesions)"
      },
      {
       "t": "Poor brushing: a new toothbrush",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She's brushing with blood."
      },
      {
       "t": "Dry eyes: tear drops",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Drops don't dissolve ropes."
      },
      {
       "t": "Fungus in the mouth: nystatin",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "That'd be white and could be wiped off."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Where does the needle go?",
     "q": "The houseman wants to take the sample right in the middle of the biggest sore. What do you say?",
     "sec": "invest",
     "teach": "PLACE: 3–5 mm BESIDE the sore, where the mucosa still holds (cheek better than gum). TWO pieces: FORMALIN (split) + special MICHEL's fluid/saline < 24 h (line of antibodies): NEVER formalin for this. NEGATIVE: again, also from healthy SKIN: up to 3 ×. EYE sample: only by eye doctor, can flare up. ONLY eye ill + all negative: diagnosis by exclusion allowed.",
     "options": [
      {
       "t": "'Beside it, where the skin still holds, and two pieces: one in formalin, one in transport fluid, never both in formalin'",
       "ok": true,
       "why": "In the middle there's only what the illness left behind.",
       "ref": "Mucous membrane pemphigoid chapter, subtitle (direct immunofluorescence of perilesional mucosa; repeat biopsies if negative), bt note"
      },
      {
       "t": "'Yes, in the middle, that's where it's worst'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "That's where there's nothing left to see."
      },
      {
       "t": "'A smear with a swab is enough'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It'll show cells, not a line."
      },
      {
       "t": "'No sample at her age'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Before years of strong tablets?"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How strong?",
     "q": "The mouth would be content with an ointment. The eye has two ropes. How do you treat her?",
     "sec": "manage",
     "teach": "MOUTH/skin only: CLOBETASOL gel in a tooth splint, DAPSONE 50–100 mg (G6PD!), doxycycline. EYE, THROAT, gullet = SEVERE: PREDNISOLONE 0.5–1 mg/kg = 50 mg + DAPSONE or CYCLOPHOSPHAMIDE/RITUXIMAB. BONES, sugar, stomach, TB, worm. DAPSONE: blood count weekly ×4. LASHES out by the eye doctor; TEARS without preservative; NO operation on the inflamed eye. GLIPTIN stop.",
     "options": [
      {
       "t": "According to the eye: prednisolone 50 mg with dapsone or rituximab, watch the bones and sugar, and change the vildagliptin",
       "ok": true,
       "why": "What the mouth complains about, the eye pays for.",
       "ref": "Mucous membrane pemphigoid chapter, glance (systemic steroids with dapsone or cyclophosphamide, then rituximab, for eye, airway or oesophageal disease)"
      },
      {
       "t": "Mouth gel, and look again in half a year",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "In half a year the lid would be stuck down."
      },
      {
       "t": "Cut the ropes, then it's free",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "In an inflamed eye ten new ones grow."
      },
      {
       "t": "Dapsone 100 mg without asking about G6PD",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Her red cells could fall apart within days."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Everyday life",
     "multi": true,
     "q": "What helps her tomorrow morning already? Select all that apply.",
     "sec": "populations",
     "teach": "MOUTH: soft brush, chlorhexidine 0.2% diluted 1–2 ×, LIDOCAINE gel before meals, luke-warm soft food, no chilli/crisps; DENTIST informed (gentle, tartar away). EYE: tears hourly, lids clean, sunglasses; sight tested herself with one eye daily: red/pain/worse: SAME day. THROAT: noise breathing in: emergency. SWALLOWING. WEIGHT. NO contact lens. ID card.",
     "options": [
      {
       "t": "Numbing gel before meals, soft brush, lukewarm soft food",
       "ok": true,
       "why": "The first dal without tears in months.",
       "ref": "Mucous membrane pemphigoid chapter, subtitle (oral hygiene); oral care STANDARD"
      },
      {
       "t": "Artificial tears every hour, and cover one eye each morning and look at the calendar with the other",
       "ok": true,
       "why": "If the calendar gets blurred she comes the same day.",
       "ref": "Mucous membrane pemphigoid chapter, subtitle (lubricants); ocular monitoring STANDARD"
      },
      {
       "t": "Come at once with a noise when breathing in",
       "ok": true,
       "why": "The third room has the narrowest door.",
       "ref": "Mucous membrane pemphigoid chapter, glance (airway risk), complications"
      },
      {
       "t": "Rinse her mouth with vinegar water",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's vinegar into an open wound."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A quiet eye?",
     "q": "Four months later: mouth healed, eye white, no complaints. She'd like to stop everything. What do you do?",
     "sec": "followup",
     "teach": "SCARS can grow in a WHITE eye: MEASURE: depth of the pouch, ropes, PHOTOS every 1–3 months. REDUCE slowly: cortisone first (< 7.5 mg in 3–4 months), dapsone last; quiet for ≥ 12 months; then 5 years of checks. RELAPSE 1 in 3–4. CATARACT operation only after ≥ 3–6 quiet months + under protection. CANCER question yearly. TEETH every 3–6 months.",
     "options": [
      {
       "t": "Measure the lid pouch and take photos, reduce the cortisone slowly and keep the dapsone, and the eye check every one to three months",
       "ok": true,
       "why": "White is good. Measured is better.",
       "ref": "Mucous membrane pemphigoid chapter, manage, followup; ocular staging STANDARD (Foster/Tauber)"
      },
      {
       "t": "Stop everything, she's healed",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It's sleeping. It isn't gone."
      },
      {
       "t": "Only check when she complains",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The eye doesn't complain. That's just it."
      },
      {
       "t": "Prednisolone 50 mg for ever",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Bones, sugar, infections."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pulls the lid down.</b></li><li>Raw peeling gums and red eyes in an older person: pull the lower lid down and look for ropes.</li><li>Sample beside the sore, two pieces, one in transport fluid.</li><li>The eye and the throat set the strength of the treatment, not the mouth. G6PD before dapsone.</li><li>A white eye can go on scarring: measure and photograph. And ask about gliptins.</li></ul>"
  });

  add({
   "id": "the-swimmer-who-went-red-17m",
   "chapter": "chronic-inducible-urticaria",
   "chapterTitle": "Chronic inducible urticaria (physical urticarias)",
   "title": "The swimmer who went red",
   "teaser": "A dare: once across the glacier lake and back. After ten metres he was bright red, after twenty he went quiet. His friend pulled him out by the hair. 'He nearly drowned,' says the letter, 'poor fitness.' He's fit. You take an ice cube out of your glass, put it on his forearm and look at your watch.",
   "specialty": "Allergy and skin",
   "hue": 202,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Uses the Ice Cube",
   "diagnosis": "Cold urticaria with shock in cold water",
   "patient": "Boy, 17 years, 60 kg",
   "setting": "Emergency room, Wangdue",
   "vitals": {
    "Temp": "36.4 °C",
    "Pulse": "92",
    "BP": "112/68",
    "SpO2": "98%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "In some people the skin's alarm cells mistake cold for an enemy. A snowball: a few welts. An ice cream: a thick lip. But when the whole body jumps into cold water, all the alarms go off at once, pressure falls, and you drown in chest-high water without a cry. The proof costs nothing and takes five minutes. The rule that saves his life is a single sentence."
   },
   "objectives": [
    {
     "t": "Recognise the trigger with an ice cube",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know the difference between a nuisance and mortal danger",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat in steps, and prepare school, lake and theatre",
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
   "intro": "<p><b>Collapsed yesterday in cold water, red all over with hives.</b> <b>For a year itchy welts on his hands in winter and on his lips with ice cream.</b> Fully recovered today.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "TRIGGER: cold water/air/ice cream, scratching, sweating (small dots), pressure (hours later), sun, water, vibration?; how FAST, how LONG (< 1–2 h); whole body: dizzy, vomiting, breathless, FAINT; FAMILY + fever with it (inherited); infections before (glandular fever), medicines; pale-blue fingers (Raynaud), chilblains (days!); asthma; OPERATION planned; swimming, work outside; adrenaline ever?",
       "a": "<b>Hands after snowballs, lips after ice cream, minutes afterwards, gone in an hour; dizzy once in the river; no fever; nobody in the family; appendix operation planned? no.</b>",
       "k": "key",
       "min": 1,
       "why": "Lips with ice cream: a warning sign for the throat. Dizzy in the river: the dress rehearsal.",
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
       "t": "Pressure, pulse; skin: welts now?, brown spots (mastocytosis: rub them!), chilblains; SCRATCH the back: line rises?; lips, throat, lungs whistle; nodes, spleen; fingers; temperature",
       "a": "<b>Skin clear; scratching: only a red line; lungs clear; no brown spots.</b>",
       "k": "key",
       "min": 1,
       "why": "Clear skin's typical: the illness only exists together with its trigger.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ice cube in a thin plastic bag on the forearm, 5 minutes, look after 10",
       "tier": 1,
       "tat": 15,
       "a": "<b>A raised, itchy welt exactly in the shape of the ice cube.</b>",
       "k": "key",
       "why": "Proof for zero money. The bag: so that it's the cold and not the water.",
       "sec": "invest"
      },
      {
       "t": "How long does it take? 30 seconds, 1, 2, 3 minutes",
       "tier": 1,
       "tat": 20,
       "a": "<b>Positive already after one minute.</b>",
       "k": "key",
       "why": "Under three minutes: high risk of whole-body reactions. The number for the letter.",
       "sec": "invest"
      },
      {
       "t": "Blood count, CRP",
       "tier": 1,
       "tat": 60,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Not needed as a routine. Only because of the collapse, once.",
       "sec": "invest"
      },
      {
       "t": "Tryptase, today and later",
       "tier": 2,
       "tat": 1440,
       "a": "<b>4.1 (normal).</b>",
       "k": "key",
       "why": "A raised resting value would mean too many alarm cells in the body (mastocytosis).",
       "sec": "invest"
      },
      {
       "t": "Big allergy panel for 40 foods",
       "tier": 3,
       "tat": 1440,
       "a": "<b>Not done.</b>",
       "k": "key",
       "why": "He isn't allergic to anything one can eat. It only makes confusion.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Poor fitness?",
     "q": "A fit 17-year-old collapses red in cold water. What was it?",
     "sec": "glance",
     "teach": "COLD + HIVES + collapse = ANAPHYLAXIS through cold urticaria. DROWNING young + fit: also LONG QT (swimming!), epilepsy, heart muscle: ECG always. COLD shock (gasping) isn't red. HIVES with trigger: SCRATCH (most common), COLD, SWEAT (dots), PRESSURE (hours later), SUN, WATER. CHILBLAIN: blue-red, days. ICE test 5 min.",
     "options": [
      {
       "t": "An allergy-like shock through cold: ice cube test, and an ECG as well because of the collapse in the water",
       "ok": true,
       "why": "The ice cube drew its own portrait.",
       "ref": "Inducible urticaria chapter, glance (cold water: danger; provocation test), subtitle (cold urticaria: anaphylaxis when swimming)"
      },
      {
       "t": "Poor fitness: more training",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "More training in the cold lake?"
      },
      {
       "t": "A cramp",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Cramps don't turn the skin red with hives."
      },
      {
       "t": "A fish allergy",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He was swimming, not eating."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The one sentence",
     "q": "What's the most important sentence before he leaves the room?",
     "sec": "scenarios",
     "teach": "'NEVER again alone or with a jump into cold water: river, lake, sea, cold shower.' + SHALLOW, warm (> 25 °C), hand first, someone watching. NO ICE drinks/ice cream (throat). OPERATION/drip: warm theatre, warm FLUIDS, tell the anaesthetist. MOTORBIKE, snow: gloves, scarf. ADRENALINE 0.5 mg pen/ampoule: thigh: dizzy, breathless, vomiting + hives. OUT of the water, dry, warm.",
     "options": [
      {
       "t": "'Never jump into cold water again, and never swim alone. And whoever operates on you must know it'",
       "ok": true,
       "why": "He nodded. This time without a grin.",
       "ref": "Inducible urticaria chapter, glance (cold-water safety advice), subtitle (never swim alone in cold water)"
      },
      {
       "t": "'Harden yourself with cold showers'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A cold shower alone in the bathroom: the next collapse."
      },
      {
       "t": "'Take a tablet before you jump in'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It dampens. It doesn't make a glacier lake safe."
      },
      {
       "t": "'Stay in the house in winter'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "He's to live. With gloves."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Adrenaline",
     "multi": true,
     "q": "What does he get for an emergency, and who has to know how to use it? Select all that apply.",
     "sec": "drugs",
     "teach": "COLLAPSE before = own ADRENALINE: pen 0.3–0.5 mg or AMPOULE 1:1,000 0.5 ml + syringe + drawing: outer THIGH through the trousers, again after 5 min; LIE flat, legs up; ring; warm, dry. CETIRIZINE isn't an emergency medicine. PRACTISE with friends, teachers. TWO doses with him, check expiry date. DON'T keep in ice/sun. CARD.",
     "options": [
      {
       "t": "Adrenaline 0.5 mg for the outer thigh, practised with a trainer or an orange",
       "ok": true,
       "why": "His friend was better at it than you.",
       "ref": "Inducible urticaria chapter, glance (adrenaline auto-injector in cold urticaria with systemic reactions); dose STANDARD (WAO)"
      },
      {
       "t": "Friends, parents and class teacher have done it once themselves",
       "ok": true,
       "why": "He himself will be lying on the ground.",
       "ref": "Anaphylaxis action plan STANDARD; Inducible urticaria chapter, manage"
      },
      {
       "t": "A card: 'Cold makes shock. Warm drips, warm operating room'",
       "ok": true,
       "why": "The most dangerous cold sometimes comes out of a drip bag.",
       "ref": "Perioperative cold urticaria STANDARD; Inducible urticaria chapter, populations"
      },
      {
       "t": "Prednisolone tablets as the emergency medicine",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They need hours. He has minutes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Every day",
     "q": "Hands and face itch each morning on the way to school. What does he take?",
     "sec": "manage",
     "teach": "CETIRIZINE 10 mg daily in the cold months; not enough after 2 weeks: × 2, up to × 4 (40 mg), tiredness?; or fexofenadine/bilastine. THEN: OMALIZUMAB 300 mg/4 weeks. NO cortisone long-term. NO chlorphenamine (tired, school). LASTS on average 4–6 years, then often gone. ICE test yearly: how many minutes? GLOVES, mask, vaseline.",
     "options": [
      {
       "t": "Cetirizine 10 mg daily, raise step by step up to four times that if needed, and gloves",
       "ok": true,
       "why": "Now he can hold snowballs for three minutes. Not longer.",
       "ref": "Inducible urticaria chapter, glance (non-sedating antihistamines up to four times standard, then omalizumab)"
      },
      {
       "t": "Prednisolone 20 mg all winter",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "A moon face in exchange for welts."
      },
      {
       "t": "Chlorphenamine three times a day",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "He'd sleep through mathematics."
      },
      {
       "t": "Antibiotic cream",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "There isn't any germ on this skin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Other triggers",
     "q": "Which of these four is NOT a harmless trigger rash but needs more thought and tests?",
     "sec": "ddx",
     "teach": "WELT longer than 24 H on one place, HURTS, leaves BROWN mark = VESSEL inflammation (urticarial vasculitis): sample, complement, lupus. FEVER + joints + cold since infancy: inherited. HARMLESS: line after scratching (writing on the skin), dots on sweating, sole swollen 6 h after a march. ONLY swelling without hives: HEREDITARY angioedema: C4; ENALAPRIL.",
     "options": [
      {
       "t": "Woman, 36, welts that hurt, stay for three days and leave brown marks",
       "ok": true,
       "why": "That isn't hives any more. Sample and blood tests.",
       "ref": "Urticarial vasculitis red flags STANDARD (EAACI); Inducible urticaria chapter, ddx"
      },
      {
       "t": "Boy, 15, you can write his name on his back, gone in 30 minutes",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "That's skin writing, and harmless."
      },
      {
       "t": "Student, 20, tiny itchy dots when running, gone in 40 minutes",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "From sweating. Cetirizine."
      },
      {
       "t": "Desuup, 25, soles swollen six hours after a long march",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "From pressure. Annoying, not dangerous."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Uses the ice cube.</b></li><li>Hives in the cold, thick lip from ice cream: ice cube on the forearm for five minutes.</li><li>Whoever has it can go into shock and drown in cold water. Never jump in, never swim alone.</li><li>Collapsed once: adrenaline, practised, also with friends. Warm drips at an operation.</li><li>Cetirizine up to four times the dose. Welts that hurt and stay longer than a day are something else.</li></ul>"
  });

  add({
   "id": "the-man-who-stands-at-meetings-49m",
   "chapter": "pudendal-neuralgia",
   "chapterTitle": "Pudendal neuralgia",
   "title": "The man who stands at meetings",
   "teaser": "At conferences he stands at the back by the wall. At table he says he's already eaten. He's seen seven doctors and told each of them 'prostate', because he can't say the other word. In the waiting room all the chairs are free. He's standing. You ask: 'Is there one seat that doesn't hurt?' He goes red. 'The toilet.'",
   "specialty": "Pain",
   "hue": 260,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Asks About the Chair",
   "diagnosis": "Pudendal nerve pain",
   "patient": "Man, 49 years, 76 kg",
   "setting": "Medical outpatient, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "78",
    "BP": "130/82",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "Every nerve has a narrow place. At the wrist everyone knows it; in the pelvis nobody. There a nerve runs between two ligaments, just where you sit, and further where a bicycle saddle presses. If it gets sore, it burns in the most private spot there is. Then it takes two years, not because it's difficult, but because nobody asks and nobody says. Four questions and a finger are enough."
   },
   "objectives": [
    {
     "t": "Make it easy to talk about it",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Tell nerve pain from germs, tumour and spinal cord",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Take the pressure off the nerve, in steps",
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
   "intro": "<p><b>Burning between scrotum and anus for two years, only when sitting.</b> <b>Five courses of antibiotics for 'prostatitis'.</b> Sleeps well. Cycles 200 km a week.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Say it plainly: 'Pain between the legs is common. Where exactly?'; ONE side?; SITTING worse, STANDING/lying/TOILET seat better?; wakes at NIGHT (no!)?; burning, foreign body ('ball') in the bowel; stool, urine, sex before/after; NUMB when wiping, legs weak, can't hold urine (EMERGENCY); fever, discharge; BIKE, fall on the bottom, operation, straining; mood, partnership, thoughts of death; antibiotics so far",
       "a": "<b>Left more than right; like a hot golf ball; toilet seat good; never woken; nothing numb; began in the summer of the cycling tour; avoids his wife, never told her why.</b>",
       "k": "key",
       "min": 1,
       "why": "A toilet seat has a hole exactly there. Nobody makes that up.",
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
       "t": "With consent, companion offered: skin; feeling with cotton both sides around the anus; squeeze reflex; finger in the rectum: PROSTATE painful/soft?, lump; press at the sitting bone spine left/right: HIS pain?; pelvic floor hard as a rope?; hernia, testicles; back, legs, reflexes",
       "a": "<b>Feeling normal; prostate normal, not painful; pressing on the left at the spine of the sitting bone: exactly his burning; pelvic floor very tight; reflexes normal.</b>",
       "k": "key",
       "min": 1,
       "why": "The prostate, which received five courses of antibiotics, is innocent.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urine and culture",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Clean.</b>",
       "k": "key",
       "why": "Clean five times. The germs were never there.",
       "sec": "invest"
      },
      {
       "t": "MRI pelvis and lower back",
       "tier": 2,
       "tat": 60,
       "a": "<b>No tumour, no pressure on the nerve roots.</b>",
       "k": "key",
       "why": "Before one says 'nerve', one has to have looked once for the tumour that presses.",
       "sec": "invest"
      },
      {
       "t": "Sugar, B12",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Sugar nerves burn at the feet, and at night.",
       "sec": "invest"
      },
      {
       "t": "Numbing injection at the nerve with ultrasound/X-ray",
       "tier": 3,
       "tat": 30,
       "a": "<b>Pain gone for five hours, sat through a film.</b>",
       "k": "key",
       "why": "The fifth sign, and the proof. If it hadn't worked, no operation would work either.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prostate?",
     "q": "Burns only when sitting, never at night, toilet seat good, prostate normal. What do you think?",
     "sec": "glance",
     "teach": "5 SIGNS (Nantes): 1. AREA penis/vulva–dam–anus. 2. SITTING worse. 3. DOESN'T wake at night. 4. Feeling NORMAL. 5. NUMBING injection helps. AGAINST: NIGHT pain, NUMB, only tailbone/buttock, lump, fever, blood: look further. PROSTATITIS: fever, prostate painful, germs. ABSCESS: throbs, night. FISSURE: at stool. CAUDA: numb + urine: MRI today.",
     "options": [
      {
       "t": "The pudendal nerve's being squeezed: rule out a tumour with an MRI, then treat it",
       "ok": true,
       "why": "Five signs, four of them only by asking.",
       "ref": "Pudendal neuralgia chapter, glance (worse sitting, does not wake, no sensory loss), subtitle (Nantes criteria)"
      },
      {
       "t": "A sixth course of ciprofloxacin",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "For clean urine. And tendons that tear."
      },
      {
       "t": "It's in his head",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It's five centimetres in front of the sitting bone."
      },
      {
       "t": "Haemorrhoids: operate",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "They bleed and itch. They don't care how you sit."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Take the load off",
     "multi": true,
     "q": "What does he begin with tomorrow? Select all that apply.",
     "sec": "manage",
     "teach": "PRESSURE away: BICYCLE pause 3–6 months (then saddle with a hole, higher handlebars); U-CUSHION (open in front/behind), max 20–30 min sitting, standing desk. STOOL soft: MACROGOL, footstool; no straining. PELVIC floor LOOSEN: breathe into the belly, stretch, physiotherapist: 10–12 sessions. NO Kegel squeezing (makes it tighter!). WARM bath. MOVE: walk, swim.",
     "options": [
      {
       "t": "No bicycle for some months, a cushion with a gap, get up every twenty minutes",
       "ok": true,
       "why": "The cheapest nerve operation in the world.",
       "ref": "Pudendal neuralgia chapter, subtitle (avoid prolonged sitting; cut-out cushion; stop cycling), glance"
      },
      {
       "t": "Physiotherapy that LOOSENS the pelvic floor, with belly breathing",
       "ok": true,
       "why": "He'd been squeezing for two years without noticing it.",
       "ref": "Pudendal neuralgia chapter, glance (pelvic floor physiotherapy), subtitle (down-training is key)"
      },
      {
       "t": "Soft stool and a footstool in front of the toilet",
       "ok": true,
       "why": "Straining stretches just this nerve.",
       "ref": "Pudendal neuralgia chapter, subtitle (constipation and straining as risk factors); STANDARD"
      },
      {
       "t": "Squeeze the pelvic floor hard 100 times a day",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Even more rope round a sore nerve."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which tablet?",
     "q": "The burning's 7 out of 10. What do you add?",
     "sec": "drugs",
     "teach": "NERVE medicine: AMITRIPTYLINE 10 mg in the evening, + 10 every 1–2 weeks to 50 (ECG > 50 years/heart; dry mouth, urine!); or DULOXETINE 30 → 60 mg (+ mood); or GABAPENTIN 300 → × 3; PREGABALIN 75 × 2. 6–8 WEEKS trial; goal: −30–50%, not zero. ONE after another. PARACETAMOL/ibuprofen hardly help. NO OPIOIDS. LIDOCAINE gel locally.",
     "options": [
      {
       "t": "Amitriptyline 10 mg in the evening, raise slowly, and say honestly: it dampens, and needs six weeks",
       "ok": true,
       "why": "He knew it from his mother's shingles. Now he understood.",
       "ref": "Pudendal neuralgia chapter, glance (neuropathic agents), subtitle (amitriptyline, gabapentin, pregabalin, duloxetine)"
      },
      {
       "t": "Tramadol twice daily for the time being",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "'For the time being' has a tendency to last ten years."
      },
      {
       "t": "Diazepam every evening",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Looser for a week, dependent afterwards."
      },
      {
       "t": "Amitriptyline 100 mg from today",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "He'd fall over at night and couldn't pass water."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What nobody's asked",
     "q": "He's got up to go. At the door you ask: 'And how has it been with your wife these two years?' He sits down. For the first time. What do you do?",
     "sec": "populations",
     "teach": "PAIN in the private parts = SHAME, distance, guilt, 'He's got another woman'. ASK: closeness, sex (pain afterwards?), sleep, MOOD (PHQ-9), THOUGHTS of death: often! SAY: 'Not dangerous, not contagious, not your fault.' INVITE her along. DEPRESSION: treat too (duloxetine: both). GROUP. WORK: letter: may stand.",
     "options": [
      {
       "t": "Stay seated, let him tell it, ask about mood and dark thoughts, and invite his wife to the next appointment",
       "ok": true,
       "why": "She'd believed for two years that he couldn't stand her any more.",
       "ref": "Pudendal neuralgia chapter, subtitle (sexual dysfunction; psychological support), presentation; PHQ-9 STANDARD"
      },
      {
       "t": "'That's another department'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It took him two years to get as far as this chair."
      },
      {
       "t": "Sildenafil and goodbye",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "The question was a different one."
      },
      {
       "t": "'It'll sort itself out'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It's been sorting itself out for two years."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "If it isn't enough",
     "q": "After four months 7 has become 4. He can sit for 40 minutes. What next, and which of these signs would stop everything at once?",
     "sec": "scenarios",
     "teach": "STEPS: BLOCK with cortisone (up to 3 ×), pulsed radiofrequency, BOTULINUM into the tight muscle; OPERATION (free the nerve) ONLY if the block helped + 6–12 months without success: ~2 of 3 better. STOP + MRI TODAY: NUMB when wiping, urine doesn't come/runs, both LEGS weak, bowel not held: CAUDA. NEW night pain, lump, weight: tumour. LATER: bike again with a new saddle.",
     "options": [
      {
       "t": "Block with cortisone, repeat if needed, an operation only later; and at once to the MRI if he goes numb when wiping or can't pass water",
       "ok": true,
       "why": "He rides again. Upright, with a hole in the saddle.",
       "ref": "Pudendal neuralgia chapter, glance (image-guided blocks; decompression for refractory block-responsive patients), subtitle (exclude cauda equina)"
      },
      {
       "t": "Operation straight away next week",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The small steps are already helping."
      },
      {
       "t": "Cut the nerve",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He'd be incontinent and numb."
      },
      {
       "t": "Numb when wiping: 'That's part of it, wait'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "That's no longer this illness. That's hours."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Asks about the chair.</b></li><li>Burning between the legs, only when sitting, never at night, good on the toilet seat, feeling normal: pudendal nerve.</li><li>Prostatitis without germs, five times: question it.</li><li>Bike away, cushion with a gap, loosen instead of squeeze, soft stool, nerve medicine slowly.</li><li>Numb when wiping or urine blocked: MRI today. And ask about his wife.</li></ul>"
  });
})();
