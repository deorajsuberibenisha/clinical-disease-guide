/* Clinical Quest cases, set 583 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-cauliflower-on-the-shin-55m",
   "chapter": "chromoblastomycosis",
   "chapterTitle": "Chromoblastomycosis",
   "title": "The cauliflower on the shin",
   "teaser": "It began with a thorn, eleven years ago, in the cardamom field. A wart grew, then a second one beside it, and today a cauliflower the size of a saucer sits on his shin. It doesn't hurt, it smells a little. If you look closely, somebody has sprinkled black pepper on it.",
   "specialty": "Skin infection",
   "hue": 28,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Scrapes the Pepper",
   "diagnosis": "Chromoblastomycosis (a mould under the skin)",
   "patient": "Man, 55 years, 58 kg",
   "setting": "Dermatology outreach clinic, Samtse",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "74",
    "BP": "126/80",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Under the skin of people who work barefoot, moulds from rotting wood sometimes settle. The body can't throw them out and pushes them upwards: those are the black dots. So the diagnosis is lying on the surface and only needs to be picked up. Whoever scrapes at the right place sees brown little coins with a cross in them, and knows more in ten minutes than others did in eleven years."
   },
   "objectives": [
    {
     "t": "List the illnesses that make warts on a leg",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Take the scraping at the black dots",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat long enough, with tablet AND cold or knife",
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
   "intro": "<p><b>Warty growth of 9 cm on the right shin for eleven years, slowly bigger.</b> <b>Works barefoot; a thorn at the start.</b> Treated with TB tablets, antibiotics and a hot iron.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "START: thorn, wood, splinter; how fast; pain (little = mould; much = bacteria); PUS with GRAINS (mycetoma: colour?); black dots; ITCH; JOB, barefoot; travel, sandfly; TB cough, contact, weight; diabetes, HIV, cortisone; what's been tried and for how long; recently GROWING fast, bleeding, smelling (cancer!); lymph swelling; liver illness, heart failure (itraconazole!), medicines",
       "a": "<b>Thorn; grows a centimetre a year; itches; no grains; TB tablets for six months without effect; no heart illness; stomach tablets daily.</b>",
       "k": "key",
       "min": 1,
       "why": "The stomach tablet is important: it robs the medicine of its effect.",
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
       "t": "EDGE and centre, scars in the middle?; BLACK DOTS (magnifying glass); holes that drain?; feeling on it (leprosy); hard ulcer in one place (cancer)?; satellites; foot thick; nodes in the groin; other skin; feet: cracks, shoes; pulses",
       "a": "<b>Cauliflower with a scar in the middle, black dots at the edge, two small daughters; foot slightly swollen; no hard ulcer; nodes small, soft.</b>",
       "k": "key",
       "min": 1,
       "why": "Black dots = the mould that the body's pushing out. That's where the blade goes.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Scrape black dots, potassium hydroxide, microscope",
       "tier": 1,
       "tat": 15,
       "a": "<b>Copper-brown round cells with cross walls ('coins').</b>",
       "k": "key",
       "why": "Seen nowhere else. A drop, a glass, ten minutes: proven.",
       "sec": "invest"
      },
      {
       "t": "Skin sample, two places, also from the thickest",
       "tier": 1,
       "tat": 7200,
       "a": "<b>Granulomas with the same brown cells; no cancer.</b>",
       "k": "key",
       "why": "After more than ten years cancer can hide in there. So look at it in several places.",
       "sec": "invest"
      },
      {
       "t": "Culture on fungus medium, 4 weeks",
       "tier": 2,
       "tat": 40320,
       "a": "<b>Fonsecaea.</b>",
       "k": "key",
       "why": "The name helps with choosing the medicine if it stalls.",
       "sec": "invest"
      },
      {
       "t": "Liver values, HIV, sugar",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Normal; negative; normal.</b>",
       "k": "key",
       "why": "Months of tablets that go through the liver: know the starting point.",
       "sec": "invest"
      },
      {
       "t": "X-ray of the shin",
       "tier": 1,
       "tat": 20,
       "a": "<b>Bone clean.</b>",
       "k": "key",
       "why": "In mycetoma the bone's often eaten. This mould rarely goes deep.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Whose wart?",
     "q": "A warty leg for years. What do you list, and how do you separate them?",
     "sec": "ddx",
     "teach": "WARTY for YEARS: 1. CHROMO: black dots, dry. 2. SKIN TB: brown-red, single, Xpert. 3. MYCETOMA: swollen foot, holes, GRAINS. 4. SPOROTRICHOSIS: chain of lumps up the leg. 5. LEISHMANIA. 6. CANCER: hard, ulcer, grows fast. 7. LYMPH swelling (filariasis). 8. Podoconiosis. ALL: scrape + SAMPLE before tablets.",
     "options": [
      {
       "t": "Black dots, a thorn, dry, slow: probably a mould from wood; scrape and take a sample",
       "ok": true,
       "why": "Pepper on the cauliflower.",
       "ref": "Chromoblastomycosis chapter, glance (warty plaque with black dots in a farmer), ddx, presentation"
      },
      {
       "t": "Ordinary warts: salicylic acid",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Nine centimetres, eleven years."
      },
      {
       "t": "TB of the skin: another six months of tablets",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The first six were an answer."
      },
      {
       "t": "Cancer: take the leg off",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "First a sample. It says no."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tablet",
     "q": "Which medicine, how long, and what's spoiling it at the moment?",
     "sec": "manage",
     "teach": "ITRACONAZOLE 200–400 mg DAILY, 6–12+ MONTHS (until flat + scraping empty + 2–3 months). CAPSULE with FOOD/cola, NOT with OMEPRAZOLE/antacid. NEVER with HEART failure, simvastatin; pregnancy no. LIVER monthly at first. OR TERBINAFINE 250–500 mg. BOTH if it stalls. AMPHOTERICIN doesn't work. COST: talk beforehand: half a course = resistance.",
     "options": [
      {
       "t": "Itraconazole 200 mg twice daily with a meal for at least six to twelve months; stop the omeprazole, watch the liver",
       "ok": true,
       "why": "A long road with a small tablet.",
       "ref": "Chromoblastomycosis chapter, glance (prolonged itraconazole), subtitle (6–12+ months; terbinafine alternative); interactions STANDARD"
      },
      {
       "t": "Fluconazole 150 mg once",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "That's a treatment for thrush."
      },
      {
       "t": "Amphotericin into the vein",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Strong, poisonous, and useless here."
      },
      {
       "t": "Itraconazole together with omeprazole and simvastatin",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "One robs the effect, the other becomes poisonous."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tablet alone?",
     "multi": true,
     "q": "9 cm thick. What do you add to the tablet? Select all that apply.",
     "sec": "drugs",
     "teach": "COLD: liquid NITROGEN, 30–60 s, monthly, in patches, 3–12 sessions. HEAT: pocket warmer ~45 °C daily for hours (mould hates > 42). KNIFE: only SMALL ones (< 3–5 cm) whole with a margin, WITH tablets; large: first shrink. NO scraping/burning without tablets: seeds it. BACTERIA smell: antiseptic, antibiotic short. SWELLING: raise, bandage.",
     "options": [
      {
       "t": "Freeze it in patches once a month",
       "ok": true,
       "why": "Tablet from inside, cold from outside.",
       "ref": "Chromoblastomycosis chapter, subtitle (combine antifungal plus physical treatment; cryotherapy monthly)"
      },
      {
       "t": "A warm pack on it for some hours every day",
       "ok": true,
       "why": "The mould loves 30 degrees and hates 45. He can do that by himself.",
       "ref": "Heat therapy STANDARD (chromoblastomycosis reviews); Chromoblastomycosis chapter, manage"
      },
      {
       "t": "Cut out the two small daughters whole, under cover of the tablets",
       "ok": true,
       "why": "Small ones can be healed at one stroke.",
       "ref": "Chromoblastomycosis chapter, subtitle (surgery for small lesions: up to 100% cure)"
      },
      {
       "t": "Burn it all off with a hot iron, as before",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It scattered the seeds. Hence the daughters."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Month five",
     "q": "Flatter by half. But at the edge a hard ulcer with a raised rim has been growing for six weeks. What do you do?",
     "sec": "complications",
     "teach": "CHRONIC wound/scar/mould > 10 years + NEW: hard, ulcer, bleeds, fast, smells = CANCER of the skin (squamous): SAMPLE from the EDGE this week, nodes in the groin felt + ultrasound. THEN: cut out with a margin; continue tablets. OTHERWISE no change after 6 months: takes it? omeprazole? level, culture, + terbinafine.",
     "options": [
      {
       "t": "Sample from the edge this very week: skin cancer can grow in old lesions",
       "ok": true,
       "why": "Half healed isn't fully safe.",
       "ref": "Chromoblastomycosis chapter, subtitle (rare squamous cell carcinoma in longstanding lesions), complications"
      },
      {
       "t": "Double the itraconazole",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "A tumour isn't afraid of mould medicine."
      },
      {
       "t": "It's part of healing",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Healing doesn't get harder and higher."
      },
      {
       "t": "Freeze it more strongly",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then the cancer hides under a crust."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next thorn",
     "q": "His son works in the same field, barefoot. What do you give the village?",
     "sec": "followup",
     "teach": "SHOES/rubber boots + gloves in wood, thorns, bamboo; long trousers. THORN: out AT ONCE, soap + water, watch it for 6–8 weeks: lump that stays: show it. TETANUS vaccine. HEALTH worker: photo 'wart > 6 weeks on foot/leg + black dots' → send in. SMALL ones = one cut; BIG ones = one year. SHOES also against: hookworm, snakes, leptospira, podoconiosis.",
     "options": [
      {
       "t": "Rubber boots, take thorns out at once and wash, and show every wart on the leg that lasts longer than six weeks",
       "ok": true,
       "why": "A pair of boots costs less than a week of the tablets.",
       "ref": "Chromoblastomycosis chapter, subtitle (footwear and gloves for prevention), glance"
      },
      {
       "t": "Antifungal powder on the feet every day",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The thorn goes through the powder."
      },
      {
       "t": "Itraconazole as prevention",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "For healthy people, for years?"
      },
      {
       "t": "Don't grow cardamom any more",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It feeds the family. Boots are enough."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Scrapes the pepper.</b></li><li>A warty leg for years after a thorn, with black dots: scrape there, brown cells with a cross prove it.</li><li>Itraconazole with a meal, never with omeprazole or a weak heart, for half a year to a year.</li><li>Add cold and heat. Cut out small ones whole.</li><li>A hard new ulcer in it: sample at once, it could be cancer. And boots for the village.</li></ul>"
  });

  add({
   "id": "the-lump-beside-the-scar-30f",
   "chapter": "desmoid-tumour",
   "chapterTitle": "Desmoid tumour (aggressive fibromatosis)",
   "title": "The lump beside the scar",
   "teaser": "Nine months after the caesarean there's something hard sitting in the wall of her belly, as big as an egg, two fingers above the scar. 'A scar lump,' says the first. 'Cancer,' says the second, and wants to operate tomorrow, big. She's holding the baby on her knee and asks: 'Isn't there anything between harmless and tomorrow?' There is.",
   "specialty": "Surgery",
   "hue": 300,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Dares to Watch",
   "diagnosis": "Desmoid tumour of the abdominal wall",
   "patient": "Woman, 30 years, 55 kg",
   "setting": "Surgical outpatient, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "78",
    "BP": "112/70",
    "SpO2": "99%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "There's a tumour that never travels, never kills by spreading, but eats its way in like ivy. For decades it was cut out, always bigger, and always it came back, for it loves wounds. Then people began to look at it instead, and saw: every other one stops, some disappear. A surgeon who puts the knife away because he knows more, not because he's afraid: that's what this is about."
   },
   "objectives": [
    {
     "t": "Take the sample before the knife",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Explain active watching so that it doesn't sound like doing nothing",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise the form that belongs to a family illness",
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
   "intro": "<p><b>Hard lump in the belly wall for four months, slightly painful.</b> <b>First child nine months ago by caesarean.</b> Otherwise healthy, breastfeeding.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "SINCE when, how fast; PAIN monthly with the PERIOD (endometriosis in the scar!); pregnancy, scar, blow, operation; blood thinner (bleeding into the muscle); BOWEL: blood, diarrhoea; FAMILY: bowel cancer young, polyps, lumps on the jaw/skull, extra teeth (FAP!); other lumps; weight, fever; wish for more children; pill; gut stuck",
       "a": "<b>No pain with the period; mother healthy; father died at 41 'of the bowel'; she herself never had a look inside; wants a second child.</b>",
       "k": "key",
       "min": 1,
       "why": "Father, 41, bowel: this sentence decides the second half of this case.",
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
       "t": "Lift the head: lump stays FIXED (in the wall) or disappears (inside)?; size cm, hard, edge, movable crossways?; skin over it; hernia (cough)?; scar; other lumps: skull, jaw, skin cysts; extra teeth; belly inside; nodes; finger in the rectum",
       "a": "<b>5 cm, hard as wood, fixed when she tenses, not the skin; no hernia; a bony bump on the jaw, two skin cysts on the back.</b>",
       "k": "key",
       "min": 1,
       "why": "Bump on the jaw and skin cysts: the family illness is leaving visiting cards.",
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
       "a": "<b>Dark, solid, in the straight belly muscle, edge with little tails.</b>",
       "k": "key",
       "why": "Not blood, not a hernia, not a loop of gut.",
       "sec": "invest"
      },
      {
       "t": "MRI of the belly wall",
       "tier": 2,
       "tat": 60,
       "a": "<b>5.2 cm, grows between the muscle fibres, not into the belly.</b>",
       "k": "key",
       "why": "The starting measure: everything that comes later is compared with this.",
       "sec": "invest"
      },
      {
       "t": "Core needle sample (thick needle), way planned with the surgeon",
       "tier": 2,
       "tat": 10080,
       "a": "<b>Long quiet cells, beta-catenin in the nucleus: desmoid.</b>",
       "k": "key",
       "why": "Neither scar nor sarcoma. Without the sample every plan would be a guess.",
       "sec": "invest"
      },
      {
       "t": "Gene of the tumour (CTNNB1)",
       "tier": 3,
       "tat": 30240,
       "a": "<b>No change found.</b>",
       "k": "key",
       "why": "Most by chance have it. If it's missing: look for the inherited form.",
       "sec": "invest"
      },
      {
       "t": "Colonoscopy",
       "tier": 2,
       "tat": 2880,
       "a": "<b>Over 200 small polyps.</b>",
       "k": "key",
       "why": "The lump has saved her life: this bowel would become cancer.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tomorrow?",
     "q": "The colleague wants to cut out the lump tomorrow, 'with a big margin, it looks malignant'. What do you say?",
     "sec": "glance",
     "teach": "SOLID lump in a wall/limb: > 5 cm, deep, growing, hard: FIRST MRI + CORE NEEDLE (thick), THEN talk. NEVER cut in without a name: wrong cut in SARCOMA ruins the leg/wall; in DESMOID needless + feeds it. POSSIBLE: desmoid, sarcoma, endometriosis (monthly), scar, bleeding, hernia, lymphoma. NEEDLE path so that it can be cut out later.",
     "options": [
      {
       "t": "'First a picture and a thick needle. Without a name nobody cuts'",
       "ok": true,
       "why": "Four days that spared her half her belly wall.",
       "ref": "Desmoid chapter, glance (confirm by core biopsy), ddx; sarcoma pathway STANDARD"
      },
      {
       "t": "'Yes, out with it, then we'll know'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "After that there's a hole of 15 cm with an implant."
      },
      {
       "t": "'It's a scar lump, wait'",
       "ok": false,
       "harm": 65,
       "pit": "delay",
       "why": "Two fingers beside the scar and growing."
      },
      {
       "t": "'Cortisone into it'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Nobody injects an unknown tumour."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Something in between",
     "q": "Desmoid proven. 'So what do we do now?' What do you suggest?",
     "sec": "manage",
     "teach": "FIRST: active WATCHING: MRI after 1–2 months, then every 3, later 6. NATURE: ~1/3 shrinks, ~1/3 stands still, ~1/3 grows (mostly in the first 1–2 years). NEVER daughters. ACT when: grows on 2–3 pictures in a row, pain, near vessel/nerve/gut. PAIN: NSAID. THEN: tablets (SORAFENIB, NIROGACESTAT), cold; BELLY wall: operation possible. NO radiation in the young.",
     "options": [
      {
       "t": "'We'll watch it closely: MRI in two months, then every three. It never spreads, and more than half stop or shrink. If it grows, we act'",
       "ok": true,
       "why": "She asked: 'And I can call any time?' Any time. That belongs to it.",
       "ref": "Desmoid chapter, glance (start with active MRI surveillance; many stabilise or regress), subtitle (global consensus)"
      },
      {
       "t": "'Nothing, it's harmless'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Watching isn't looking away."
      },
      {
       "t": "'Big operation, just to be safe'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It comes back in one out of three, in the new wound."
      },
      {
       "t": "'Radiation'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "At 30, over the belly, with a wish for a child."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "200 polyps",
     "multi": true,
     "q": "The colonoscopy shows FAP. What follows from that? Select all that apply.",
     "sec": "populations",
     "teach": "FAP (gene APC): 100–1,000s of POLYPS, untreated CANCER ~ 40 years: ~100%. LARGE BOWEL out in time: BUT operation feeds DESMOIDS in the belly: date + type with the centre; keyhole. STOMACH/duodenum camera, THYROID ultrasound. FAMILY: each child 50%: gene test; without a gene: look into the bowel from 10–12 years. BABY: later. DESMOID inside the belly = the more dangerous one.",
     "options": [
      {
       "t": "Her large bowel has to come out before cancer grows in it; date and way together with a centre",
       "ok": true,
       "why": "The lump was the messenger. The message was in the bowel.",
       "ref": "FAP care STANDARD (ESGE/ASCRS); Desmoid chapter, subtitle (FAP-associated, often after colectomy), invest"
      },
      {
       "t": "Examine brothers and sisters: gene test or colonoscopy",
       "ok": true,
       "why": "Father at 41. There are three siblings.",
       "ref": "FAP cascade testing STANDARD; Desmoid chapter, glance (FAP)"
      },
      {
       "t": "Look at the stomach, duodenum and thyroid too",
       "ok": true,
       "why": "There, too, the gene leaves things behind.",
       "ref": "FAP surveillance STANDARD (ESGE 2019)"
      },
      {
       "t": "A colonoscopy every ten years is enough",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "With 200 polyps ten years would be too late."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A second child",
     "q": "'May I get pregnant?' What do you tell her?",
     "sec": "conflicts",
     "teach": "PREGNANCY can make desmoids grow (~40–50%), afterwards they often shrink again; birth safe mostly; NOT forbidden. BETTER when it's been stable for ≥ 6–12 months. NO tablets (sorafenib, nirogacestat harm the child/ovaries): contraception during them. PILL with oestrogen: better not: copper coil. ULTRASOUND/MRI without contrast in pregnancy. FAP: 50% risk for the child: advice. BIRTH: avoid a caesarean if possible.",
     "options": [
      {
       "t": "'Yes, best when the lump's been quiet for a year and the bowel's been sorted out. It may grow meanwhile, but mostly calms down again'",
       "ok": true,
       "why": "An answer with a calendar, not with a ban.",
       "ref": "Desmoid chapter, patho (oestrogen may trigger), presentation (often postpartum); pregnancy advice STANDARD (Desmoid consensus)"
      },
      {
       "t": "'Never again'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's not what the figures say."
      },
      {
       "t": "'Quickly, before it grows'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "First the bowel has to be made safe."
      },
      {
       "t": "'Take the pill for ten years'",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Its hormone can feed the lump."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Month eight",
     "q": "MRI: 5.2 → 5.0 → 3.9 cm. A visiting surgeon: 'Small and handy now, shall I cut it out quickly?' What do you say?",
     "sec": "followup",
     "teach": "SHRINKING: leave it ALONE: every wound can wake it. CONTINUE: MRI 6-monthly up to 3–5 years, then yearly. SIGNAL dark in the MRI = scar, quiet. PHYSIO, sport allowed. PAIN gone. NEW lumps, belly pain, gut stuck: come (FAP!). FILE: 'Desmoid: before any operation ring …'.",
     "options": [
      {
       "t": "'Thank you, no. It's going by itself. Your knife would only wake it up'",
       "ok": true,
       "why": "The best thing one can say to a lump: carry on like that.",
       "ref": "Desmoid chapter, patho (trauma/surgery may trigger), subtitle (some regress spontaneously), glance"
      },
      {
       "t": "'Yes, now it's easy'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "And in half a year it's in the new scar."
      },
      {
       "t": "'Then no more checks either'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It can still change its mind."
      },
      {
       "t": "'Sorafenib, so that it goes faster'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Side effects against a lump that's already leaving."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Dares to watch.</b></li><li>A hard lump in a wall or limb: MRI and a thick needle first, then the knife, if at all.</li><li>Desmoid: never spreads. Watch it with MRI, because more than half stop or shrink.</li><li>No typical gene in the tumour, bony bumps, a father with bowel cancer: look in the bowel (FAP).</li><li>If it's shrinking, leave it alone. Every wound can wake it.</li></ul>"
  });

  add({
   "id": "six-years-of-the-wrong-tablets-28m",
   "chapter": "limb-girdle-muscular-dystrophy",
   "chapterTitle": "Limb-girdle muscular dystrophies (LGMD)",
   "title": "Six years of the wrong tablets",
   "teaser": "CK 9,000, weak thighs, inflammation in the sample: 'polymyositis'. That was at 22. Since then prednisolone, then azathioprine, then more prednisolone. He's got weaker, round in the face, and broken a vertebra. 'It's a stubborn inflammation,' the last letter says. You ask him to stand on tiptoe. He can't. He never could since school.",
   "specialty": "Muscles and genes",
   "hue": 206,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Questions the Stubborn One",
   "diagnosis": "Limb-girdle muscular dystrophy (dysferlin), mistaken for muscle inflammation",
   "patient": "Man, 28 years, 70 kg",
   "setting": "Neurology clinic, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "80",
    "BP": "148/94",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "An inflammation of the muscle comes in weeks, hurts, and answers cortisone. A muscle that's built wrongly crumbles over years and doesn't answer anything. Under the microscope both can look alike, because crumbling attracts white cells. If a medicine doesn't help for six years, it isn't the patient who's stubborn. It's the diagnosis."
   },
   "objectives": [
    {
     "t": "Name the five signs that speak against inflammation",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Get the right test, and come off cortisone safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the forms in which the heart or breathing is in danger",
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
   "intro": "<p><b>Weak thighs for eight years, slowly worse despite six years of cortisone.</b> <b>CK between 6,000 and 11,000.</b> Was the best sprinter in his class at 14.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "AS A CHILD: sport, tiptoe, ran late?; START: weeks or years?; what goes first: stairs, tiptoe, arms; pain, swallowing, skin (dermatomyositis); CRAMPS, dark urine after sport; did cortisone EVER help (strength, not CK)?; statin; FAINTS, racing; breathless lying, morning headache; PARENTS related; siblings, uncles; anaesthetic trouble",
       "a": "<b>Good sprinter; since 18 can't stand on tiptoe, then stairs; cortisone 'never, only hungry'; parents second cousins; brother of 25 'weak calves', no doctor.</b>",
       "k": "key",
       "min": 1,
       "why": "Calves at 18, a brother, related parents: that's written in the genes, not in the defence.",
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
       "t": "WALK, tiptoe, heels, from the floor (hands on thighs?); each group left = right?; wasted: CALVES?, big calves?; shoulder blades stand out; face, eyes, swallowing free?; reflexes; feeling; contractures elbow/ankle (heart!); pulse rhythm; breathing lying; skin; back pain",
       "a": "<b>Can't stand on tiptoe, calves thin; thighs 3/5; shoulder blades flat; face, swallowing normal; elbows free; pulse regular; round face, stripes.</b>",
       "k": "key",
       "min": 1,
       "why": "Calves first, face and swallowing free: that's a pattern. Inflammation doesn't choose like that.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CK curve over six years beside the cortisone doses",
       "tier": 1,
       "tat": 10,
       "a": "<b>6,000–11,000, without any connection with the dose.</b>",
       "k": "key",
       "why": "If cortisone worked, the curve would obey. It just does what it wants.",
       "sec": "invest"
      },
      {
       "t": "Myositis antibodies",
       "tier": 2,
       "tat": 10080,
       "a": "<b>All negative.</b>",
       "k": "key",
       "why": "ANTI-HMGCR/SRP would be the exception: high CK, weeks to months, treatable. Always rule out!",
       "sec": "invest"
      },
      {
       "t": "MRI of the leg muscles",
       "tier": 2,
       "tat": 60,
       "a": "<b>Fat in the back of the calves and thighs, evenly, front spared.</b>",
       "k": "key",
       "why": "Fat = old. Inflammation would be white with water. The pattern names the gene.",
       "sec": "invest"
      },
      {
       "t": "Gene panel for muscle illnesses (abroad)",
       "tier": 3,
       "tat": 30240,
       "a": "<b>Dysferlin: both copies changed.</b>",
       "k": "key",
       "why": "A blood sample that would've spared him six years.",
       "sec": "invest"
      },
      {
       "t": "ECG, heart ultrasound, breathing power sitting + lying",
       "tier": 1,
       "tat": 60,
       "a": "<b>Normal; normal; 88% and 85%.</b>",
       "k": "key",
       "why": "In this type heart and lungs mostly stay healthy. Measure once, then every 2–3 years.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stubborn?",
     "q": "Six years of cortisone without effect. What speaks against an inflammation?",
     "sec": "glance",
     "teach": "AGAINST myositis, FOR dystrophy: 1. YEARS not weeks. 2. Cortisone never gave STRENGTH. 3. PATTERN: calves/shoulder blades/lopsided, face + swallowing free. 4. FAMILY/related parents. 5. CK very high from youth on, ANTIBODIES negative. INFLAMMATION in the sample DOESN'T prove it (dysferlin, FSHD). TREATABLE ones checked: HMGCR/SRP, POMPE (breathing lying!), thyroid, vitamin D.",
     "options": [
      {
       "t": "Slow since youth, calves first, brother, related parents, no answer: muscular dystrophy; do the gene test",
       "ok": true,
       "why": "Five signs. The sixth is six years.",
       "ref": "LGMD chapter, glance (beware labelling dysferlinopathy as polymyositis), subtitle (very high CK, poor steroid response)"
      },
      {
       "t": "Stronger: rituximab",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "You can't suppress a building fault."
      },
      {
       "t": "Take another muscle sample",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It would say 'inflammation' again."
      },
      {
       "t": "He's not taking his tablets",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Look at his round face: he takes them."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Away with the cortisone",
     "q": "He takes prednisolone 20 mg daily, for six years. How do you stop it?",
     "sec": "manage",
     "teach": "NOT abruptly: adrenal gland asleep. 20 → 15 → 10 → 7.5 → 5 mg, each 2–4 WEEKS; then 1 mg/month or HYDROCORTISONE; cortisol at 8:00 > 10 µg/dL: stop. SICK: double; vomiting: injection; CARD. BONES: vertebra broken: DXA, vitamin D, ALENDRONATE. PRESSURE, sugar fall: reduce tablets. AZATHIOPRINE can stop. STRENGTH may even get better.",
     "options": [
      {
       "t": "Slowly over months, with a card for sick days; protect his bones; azathioprine may stop now",
       "ok": true,
       "why": "The first tablet that made him stronger was the one he left out.",
       "ref": "LGMD chapter, bt note (avoid prolonged steroids for presumed myositis); steroid tapering STANDARD (ESE/ES 2024)"
      },
      {
       "t": "Stop today, it was wrong after all",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Tomorrow he'd be lying in shock."
      },
      {
       "t": "Carry on, one never knows",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "We know. The next vertebra knows it too."
      },
      {
       "t": "Replace it with creatine and anabolic steroids",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "From one mistake into the next."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What helps?",
     "multi": true,
     "q": "No medicine for the gene yet. What do you offer him nevertheless? Select all that apply.",
     "sec": "populations",
     "teach": "EXERCISE: light–moderate, bike, water, no HARD strength/downhill running (dark urine!). ANKLE splints: walks more safely. WEIGHT. STRETCHING. HOUSE, handrail, WORK (sitting). VACCINES. ANAESTHETIC card: NO SUCCINYLCHOLINE, no gases (potassium, fever). STATIN carefully. RESEARCH register. SOUL: anger over six years. TREAT the pressure.",
     "options": [
      {
       "t": "Ankle splints and gentle regular training, cycling or water, never until it hurts",
       "ok": true,
       "why": "He walks in the market again without looking at the ground.",
       "ref": "LGMD chapter, subtitle (physiotherapy; avoid overexertion)"
      },
      {
       "t": "A card for every anaesthetic: no succinylcholine",
       "ok": true,
       "why": "A small word that can stop the heart.",
       "ref": "LGMD chapter, subtitle (anaesthetic precautions); STANDARD"
      },
      {
       "t": "Say: 'We were wrong for six years. I'm sorry'",
       "ok": true,
       "why": "He'd been waiting for this sentence longer than for the gene test.",
       "ref": "Open disclosure STANDARD; LGMD chapter, pearls"
      },
      {
       "t": "Heavy weights, so that the muscle grows",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It tears what doesn't grow back."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The brother",
     "q": "His brother, 25, 'weak calves', wants to do construction work abroad. What do you do?",
     "sec": "followup",
     "teach": "RECESSIVE: each sibling 25% ill, 50% carrier. BROTHER: CK today, look at tiptoe, gene test for the KNOWN fault (cheap). ILL: choose WORK: no heavy lifting; NO cortisone if someone abroad finds the CK. CHILDREN of the patient: all carriers, ill only if partner carries it too: related? Test her. HEALTHY siblings decide themselves.",
     "options": [
      {
       "t": "CK and gene test for the known fault, advise on his job, and give him a letter: 'High CK: this isn't an inflammation'",
       "ok": true,
       "why": "The letter's meant to spare him his brother's face.",
       "ref": "LGMD chapter, subtitle (R2 dysferlin, recessive); family testing STANDARD (AAN)"
      },
      {
       "t": "Nothing, he's got no complaints",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "'Weak calves' is a complaint."
      },
      {
       "t": "Prednisolone as prevention",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "That would only make a second moon face."
      },
      {
       "t": "Tell him he mustn't marry",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Nobody has the right to say that."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another family, another gene",
     "q": "Woman, 35, weak thighs and stiff elbows since youth, CK 600. She fainted last week, pulse 38. Her mother died suddenly at 44. What's in danger here?",
     "sec": "scenarios",
     "teach": "LAMIN A/C (LMNA): ELBOWS/Achilles stiff early + weak + HEART: BLOCK, fibrillation, sudden death, also when the muscles are hardly weak. FAINT/pulse 38: MONITOR today; not just a pacemaker: DEFIBRILLATOR. FAMILY: ECG + ultrasound + gene for all, yearly. ALSO heart: SARCOGLYCAN, FKRP (+ breathing), MYOTONIC, Emery–Dreifuss. BREATHING: FKRP, Pompe.",
     "options": [
      {
       "t": "The heart: lamin illness with block; monitor today, a defibrillator rather than just a pacemaker, and examine the family",
       "ok": true,
       "why": "The muscles are only the preface here.",
       "ref": "LGMD chapter, glance (ECG/echo for lamin A/C, sarcoglycan and FKRP forms), subtitle; LMNA device STANDARD (ESC)"
      },
      {
       "t": "The thighs: physiotherapy",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "First she has to survive the week."
      },
      {
       "t": "The nerves: an EEG",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The pulse of 38 explains the faint."
      },
      {
       "t": "Atropine tablets and home",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It's no solution for a dying wire."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Questions the stubborn one.</b></li><li>'Muscle inflammation' that's never responded to cortisone in years: question the diagnosis.</li><li>Slow since youth, a pattern, related parents, siblings: gene test. Inflamed cells in the sample prove nothing.</li><li>Reduce cortisone slowly, never abruptly. Card for every anaesthetic.</li><li>Stiff elbows, faint and slow pulse with weak muscles: the heart's in danger, and the family's too.</li></ul>"
  });

  add({
   "id": "she-chews-everything-forty-times-46f",
   "chapter": "oesophageal-rings-webs",
   "chapterTitle": "Oesophageal rings and webs (Schatzki ring, Plummer-Vinson syndrome)",
   "title": "She chews everything forty times",
   "teaser": "At family meals she's always the last. She chews, counts, drinks after it, smiles. 'I'm just slow.' For five years she hasn't eaten a piece of meat. She only comes because of her nails: they've become hollow, like little spoons, and a drop of water stays lying in them.",
   "specialty": "Gullet and blood",
   "hue": 340,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Puts a Drop on the Nail",
   "diagnosis": "Plummer–Vinson syndrome (web in the gullet with iron deficiency)",
   "patient": "Woman, 46 years, 47 kg",
   "setting": "Medical outpatient, Damphu Hospital",
   "vitals": {
    "Temp": "36.5 °C",
    "Pulse": "96",
    "BP": "108/66",
    "SpO2": "98%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Iron isn't only for the blood. Tongue, nails, corners of the mouth and the skin of the gullet need it too. If it's missing for years, thin curtains sometimes grow in the upper gullet. The food gets stuck, so one eats less, so the iron falls further. A circle that can be broken with a cheap tablet. And that has to be watched, because behind the curtain a cancer occasionally grows."
   },
   "objectives": [
    {
     "t": "Ask women with anaemia one question about swallowing",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the lack, the web and the cause",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know the alarm signs of cancer in the gullet",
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
   "intro": "<p><b>Solid food sticks high up in the throat, for five years.</b> <b>Tired, breathless on climbing, spoon nails.</b> Heavy periods; ferritin never measured.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHERE does it stick: throat/breast; only SOLID (narrow) or liquid too (nerve/muscle)?; getting WORSE quickly, weight (CANCER!); choking, through the nose; heartburn; meat stuck completely?; IRON: periods, births, stool black, worms, diet, tea, coeliac; eats ICE/earth; tired; allergies, asthma (eosinophilic); doma, tobacco, ara, very hot tea; radiation; family; tablets that burn",
       "a": "<b>High up, only solid, steady for five years; periods eight days with clots; butter tea with each meal; chews doma; weight steady.</b>",
       "k": "key",
       "min": 1,
       "why": "Steady for five years: argues for a web. Doma: argues for looking closely nevertheless.",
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
       "t": "NAILS: drop of water stays; tongue smooth, red; corners cracked; pale; mouth: white/red patches (doma), opening; neck: nodes, thyroid; collarbone; voice; swallow a sip: watch; heart: noise, legs; belly, spleen; finger in the rectum",
       "a": "<b>Drop stays lying; tongue like polished; corners cracked; very pale; no nodes; mouth without white patches; voice clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Three rooms are calling for iron: nails, tongue, corners.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, ferritin",
       "tier": 1,
       "tat": 60,
       "a": "<b>Hb 8.1, MCV 64; ferritin 4.</b>",
       "k": "key",
       "why": "Emptier isn't possible. That's where all the rest comes from.",
       "sec": "invest"
      },
      {
       "t": "X-ray film while swallowing contrast",
       "tier": 1,
       "tat": 30,
       "a": "<b>Thin ledge from the front, high up in the gullet.</b>",
       "k": "key",
       "why": "Best taken from the side and as a film: on a single picture it's easily missed.",
       "sec": "invest"
      },
      {
       "t": "Camera, careful, by an experienced hand",
       "tier": 2,
       "tat": 60,
       "a": "<b>Thin web just below the upper gate, tears on passing; below it all normal; samples taken.</b>",
       "k": "key",
       "why": "Go in under sight! Whoever pushes blindly tears it, or overlooks it. Samples: no cancer, no eosinophils.",
       "sec": "invest"
      },
      {
       "t": "Coeliac antibodies, stool for worms and blood",
       "tier": 1,
       "tat": 2880,
       "a": "<b>Negative; hookworm eggs; no blood.</b>",
       "k": "key",
       "why": "Three thieves of iron: period, worm, tea.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the womb",
       "tier": 1,
       "tat": 20,
       "a": "<b>Fibroid of 4 cm.</b>",
       "k": "key",
       "why": "The main thief has a name.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The question",
     "q": "Spoon nails, ferritin 4, chews forty times. What do you put together?",
     "sec": "glance",
     "teach": "ANAEMIA in women: always ask: 'Does food get stuck?' TRIAD: STICKS high + IRON lack + WEB = Plummer–Vinson. SOLID only, steady: ring/web. SOLID → then LIQUID, weeks, weight: CANCER. BOTH from the start: muscle (achalasia). LOW, meat, > 50: SCHATZKI ring. YOUNG man, allergies: EOSINOPHILIC. BURNS: reflux scar. CHOKES at once: nerves.",
     "options": [
      {
       "t": "Lack of iron with a web in the upper gullet; look with contrast or a camera, and samples because of the cancer",
       "ok": true,
       "why": "The nail and the meat belonged together.",
       "ref": "Oesophageal webs chapter, glance (dysphagia with iron deficiency, koilonychia and glossitis: Plummer–Vinson)"
      },
      {
       "t": "She's just a slow eater",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "For five years without meat, with spoon nails?"
      },
      {
       "t": "A lump in the throat from nerves",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "That goes away when eating. This one comes when eating."
      },
      {
       "t": "Acid: omeprazole",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It lowers the uptake of iron further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How much iron?",
     "q": "Hb 8.1, ferritin 4, 47 kg. How do you fill the store?",
     "sec": "drugs",
     "teach": "BY MOUTH: 60 mg iron 1 × daily or every other day, empty stomach + orange/tomato; NOT with TEA/milk/omeprazole (2 h apart); 3 months beyond normal. SWALLOWING tablets: does it get stuck? → SYRUP. VEIN if: badly tolerated, < 8, heavy loss: need 47 × (15 − 8.1) × 2.4 + 500 = ~1,280 mg: IRON SUCROSE 200 mg × 6. BLOOD only with heart trouble/< 7. SWALLOWING gets better in WEEKS.",
     "options": [
      {
       "t": "Iron as syrup or into the vein, about 1,300 mg in all; tea two hours apart",
       "ok": true,
       "why": "After four weeks she ate dal without counting.",
       "ref": "Oesophageal webs chapter, glance (correct iron), drugs (oral iron; iron sucrose if intolerant); Ganzoni STANDARD"
      },
      {
       "t": "Iron tablet together with butter tea",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "The tea keeps two thirds for itself."
      },
      {
       "t": "Two bags of blood",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "She's been living with 8.1 for years, without heart trouble."
      },
      {
       "t": "Vitamin B12",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "MCV 64 is calling for iron."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And the curtain?",
     "q": "Iron's running. Does the web still need anything?",
     "sec": "manage",
     "teach": "THIN webs often tear when the camera passes or go with IRON. STAYS stuck after 4–8 weeks/tight: STRETCH with balloon/bougie once, under sight. AFTERWARDS: PAIN in chest/neck, air under the skin, fever = HOLE: CT, nothing by mouth, antibiotic, surgeon. SCHATZKI: stretch + OMEPRAZOLE. EOSINOPHILIC: budesonide/PPI, carefully.",
     "options": [
      {
       "t": "Wait to see what iron and the camera have done; if solids still stick, stretch it carefully once",
       "ok": true,
       "why": "One thin curtain, one careful hand.",
       "ref": "Oesophageal webs chapter, glance (correct iron, dilate if needed), manage"
      },
      {
       "t": "Cut open the neck and remove it",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "For a sheet of tissue paper."
      },
      {
       "t": "Only minced food for life",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "That's exactly how she got here."
      },
      {
       "t": "Push a hard tube down blindly",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "That's how one makes holes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stop the thieves",
     "multi": true,
     "q": "So that ferritin doesn't fall to 4 again: what do you treat? Select all that apply.",
     "sec": "followup",
     "teach": "SEARCH each iron lack: PERIOD (> 7 days, clots: TRANEXAMIC ACID 1 g × 3, hormone COIL, fibroid), WORM (ALBENDAZOLE 400 mg), GUT (> 50/men: camera both ends), COELIAC, diet, births. CHECK: Hb 2–4 weeks (+1–2), ferritin 3 months (> 50). GULLET: camera again in 1–2 years/at once if worse: CANCER 3–15%. DOMA + tobacco stop; mouth once a year.",
     "options": [
      {
       "t": "Tranexamic acid on heavy days, or a hormone coil, and advice about the fibroid",
       "ok": true,
       "why": "The main thief gets caught first.",
       "ref": "Heavy menstrual bleeding care STANDARD (NICE NG88); Oesophageal webs chapter, glance (find the cause of iron loss)"
      },
      {
       "t": "Albendazole 400 mg against the hookworm, and shoes in the field",
       "ok": true,
       "why": "The small thief with many teeth.",
       "ref": "WHO deworming STANDARD; Oesophageal webs chapter, scenarios (iron; find blood loss)"
      },
      {
       "t": "Give up doma, and another look in the gullet in one to two years",
       "ok": true,
       "why": "The web's a warning sign for cancer up there.",
       "ref": "Oesophageal webs chapter, glance (keep in mind the cancer risk), populations (surveillance judgement)"
      },
      {
       "t": "Take out the womb straight away",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "There are three smaller steps before that."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Stuck at the wedding",
     "q": "Another patient, 62: at a wedding a piece of pork gets stuck. He sits there, saliva runs out of his mouth, can speak and breathe. The guests are banging him on the back. What's right?",
     "sec": "scenarios",
     "teach": "CAN SPEAK/breathe = in the GULLET, not the windpipe: DON'T bang, don't push after. SALIVA runs = shut completely: CAMERA within 2 h if possible, 6 h at the latest (up to 24 h only if his saliva still goes down). SIT, spit out, nothing by mouth, drip. NO glucagon hope, NO papain/meat tenderiser. SHARP bone, battery: AT ONCE. CAN'T speak/blue: belly thrusts! AFTERWARDS: samples (eosinophils), RING stretched, omeprazole, chew.",
     "options": [
      {
       "t": "He can speak, so it's in the gullet: let him sit, nothing by mouth, and to the endoscope within hours, because he can't even swallow his saliva",
       "ok": true,
       "why": "Breathing first, then the pork.",
       "ref": "Oesophageal webs chapter, scenarios (meat stuck, drooling: urgent endoscopy), populations; time limits STANDARD (ESGE 2016)"
      },
      {
       "t": "Wash it down with a lot of water",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The water lands in his lungs."
      },
      {
       "t": "Belly thrusts",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "They're for the windpipe. He's speaking."
      },
      {
       "t": "Go home and sleep, it'll slip down",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Saliva all night, and the wall dies off under pressure."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Puts a drop on the nail.</b></li><li>Ask every anaemic woman: 'Does food get stuck?' High up, only solid, for years, with spoon nails: web from lack of iron.</li><li>Iron, away from tea, and look for the thief: period, worm, gut.</li><li>If it still sticks: stretch it carefully, once. Keep an eye on it because of cancer.</li><li>Quickly worse, weight, then liquid too: cancer until disproved. Can't swallow saliva: endoscope within 2 to 6 hours.</li></ul>"
  });

  add({
   "id": "eighty-four-units-and-still-high-45f",
   "chapter": "lipodystrophy-lipohypertrophy",
   "chapterTitle": "Lipohypertrophy and lipodystrophy",
   "title": "Eighty-four units and still high",
   "teaser": "Sugar 340, then 58, then 290. For a year they've been turning up her insulin; 84 units it is by now. 'You're not keeping to the diet,' it says on the card, three times, underlined. You ask her to show you where she injects. She lifts her blouse. To the left and right of her navel lie two soft hills.",
   "specialty": "Diabetes",
   "hue": 118,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Feels the Hills",
   "diagnosis": "Fat lumps from insulin injections (lipohypertrophy)",
   "patient": "Woman, 45 years, 60 kg, type 1 diabetes for 19 years",
   "setting": "NCD clinic, Wangdue",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "82",
    "BP": "124/78",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Insulin makes fat grow where it's always injected. The hill's soft and doesn't hurt, so everybody loves to inject there. But inside it the insulin gets lost, sometimes for hours, and then comes back all at once. The dose rises, the hill grows, the sugar dances. And the day somebody finally says 'inject somewhere else' becomes the most dangerous of all, if he doesn't also say: 'and less of it'."
   },
   "objectives": [
    {
     "t": "See and feel the injection sites at every visit",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Move to healthy skin with a smaller dose",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Teach the four rules, and get enough needles",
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
   "intro": "<p><b>HbA1c 11.2% despite 84 units a day (1.4 units per kilo).</b> <b>Twice unconscious with low sugar.</b> Uses one needle for two weeks.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "SHOW me how you inject: where, how, needle, angle, how long left in; same spot why?; needle how often; COLD insulin; expired, frozen, sun; forgotten doses; LOWS: when, how often, notices them?; eats what/when; work, sport; KETONES; periods; weight, low mood, 'diabulimia'; kidney, thyroid, coeliac; cortisone; money, fridge; who helps at a low?",
       "a": "<b>'There it doesn't hurt.' Two spots for eleven years; one needle for 14 days because there are only two per month; lows always when she injects into her thigh for once.</b>",
       "k": "key",
       "min": 1,
       "why": "In the thigh it works! That was the proof, and she nearly died of it.",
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
       "t": "LOOK standing + lying, from the side, light from the side; FEEL with flat fingers and gel: rubbery, thicker; ALL places: belly, thighs, arms, buttocks; measure + mark with a pen; dents (loss of fat)?, redness, pus; feet, eyes, pressure; weight; neck: thyroid",
       "a": "<b>Two rubbery hills of 7 and 6 cm; thighs, buttocks, arms free; feet with good feeling.</b>",
       "k": "key",
       "min": 1,
       "why": "In half of cases one only feels them and sees nothing. That's why: hands on, every time.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Read the sugar diary with the place written beside each",
       "tier": 1,
       "tat": 10,
       "a": "<b>Belly: 180–390. Thigh: 44–70 two hours later.</b>",
       "k": "key",
       "why": "The same dose, two worlds. No laboratory explains it better.",
       "sec": "invest"
      },
      {
       "t": "HbA1c",
       "tier": 1,
       "tat": 20,
       "a": "<b>11.2%.</b>",
       "k": "key",
       "why": "The mean of 340 and 58. It doesn't show the dance.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, TSH, coeliac antibodies",
       "tier": 1,
       "tat": 1440,
       "a": "<b>0.8; normal; negative.</b>",
       "k": "key",
       "why": "Weak kidney, thyroid, adrenal gland or coeliac disease also make sugar dance.",
       "sec": "invest"
      },
      {
       "t": "Ketones",
       "tier": 1,
       "tat": 5,
       "a": "<b>0.3.</b>",
       "k": "key",
       "why": "No ketones, so no emergency today.",
       "sec": "invest"
      },
      {
       "t": "Look at the insulin and fridge",
       "tier": 1,
       "tat": 5,
       "a": "<b>Kept well, in date.</b>",
       "k": "key",
       "why": "Frozen or cooked insulin is water. Ask once.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The underlined sentence",
     "q": "Three times 'not keeping to the diet'. What do you do before you write it a fourth time?",
     "sec": "glance",
     "teach": "DANCING/high sugar on insulin: 6 QUESTIONS: 1. PLACES felt? 2. TECHNIQUE shown? 3. NEEDLE how often? 4. INSULIN spoilt? 5. DOSES forgotten/money? 6. ILLNESS: kidney, thyroid, cortisol, coeliac, infection, mood. ONLY THEN diet, dose. > 1 UNIT/kg in type 1 = something's wrong. LUMPS: up to HALF of all who inject.",
     "options": [
      {
       "t": "Look at and feel the places where she injects, and let her show you how she does it",
       "ok": true,
       "why": "Two minutes, and an apology on the card.",
       "ref": "Lipohypertrophy chapter, glance (check injection sites by touch), subtitle (inspect AND palpate at every review)"
      },
      {
       "t": "Raise to 96 units",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Even more petrol into a hill with a leaky tank."
      },
      {
       "t": "Explain the diet a fourth time",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She's been living on dal and hunger."
      },
      {
       "t": "Admit her for observation of what she eats",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "She's a patient, not a suspect."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Move, but how?",
     "q": "From tomorrow she's to inject into healthy skin. What about the 84 units?",
     "sec": "manage",
     "teach": "HEALTHY skin takes up MORE: REDUCE total 10–20% (big lumps/earlier lows: 20–30%): 84 − 20% = 67 UNITS. BASAL + meals both. MEASURE 4–7 × daily for 2 weeks, also 3:00; BEDTIME < 100: snack. ADJUST every 3 days by 1–2 units/10%. PHONE every 2–3 days. SUGAR in her pocket, FAMILY: GLUCAGON/how to help. DON'T drive on the first days.",
     "options": [
      {
       "t": "Reduce by about a fifth, to 67 units, measure often, also at night, and phone every two or three days",
       "ok": true,
       "why": "The same insulin suddenly works twice as well.",
       "ref": "Lipohypertrophy chapter, glance (reduce the dose when moving to healthy tissue), subtitle (often 10–20%)"
      },
      {
       "t": "84 units into the thigh",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "She's done that twice. Twice unconscious."
      },
      {
       "t": "Go on injecting into the hills, but more",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The hill always wins against the dose."
      },
      {
       "t": "Stop insulin for a week, let the skin rest",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "With type 1 she'd be dead by then."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four rules",
     "multi": true,
     "q": "What do you practise with her before she leaves? Select all that apply.",
     "sec": "followup",
     "teach": "1. NEVER into a lump. 2. ROTATE: belly 4 fields, one field a WEEK, each prick a FINGER's breadth (1 cm) from the last; thighs, buttocks. 3. NEW needle each time (or as often as possible), 4 mm, 90°, count to 10. 4. INSULIN at room temperature, alcohol dry. MEALS: belly (fast); NIGHT: thigh/buttock. MARK lumps with a pen. HILLS shrink in 2–6 MONTHS.",
     "options": [
      {
       "t": "Belly in four fields, one field per week, each prick a finger's breadth from the last",
       "ok": true,
       "why": "She drew a clock on her belly and laughed.",
       "ref": "Lipohypertrophy chapter, subtitle (rotate systematically; quadrants; inject about 1 cm apart)"
      },
      {
       "t": "Short 4 mm needle, straight in, count to ten, a new one as often as possible",
       "ok": true,
       "why": "A used needle has a hook at the tip.",
       "ref": "Lipohypertrophy chapter, subtitle (4 mm pen needles at 90°, single-use)"
      },
      {
       "t": "Before each injection feel with a flat hand: is there a lump?",
       "ok": true,
       "why": "Her own fingers are there every day. Yours aren't.",
       "ref": "Lipohypertrophy chapter, glance (stop using lumps)"
      },
      {
       "t": "Massage the hills hard after injecting",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Then the insulin comes all at once."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two needles per month",
     "q": "'We only have two needles per patient per month,' says the nurse. What do you do?",
     "sec": "overview",
     "teach": "COUNT: 4 injections × 30 = 120; realistic at first: 1 per DAY = 30. WRITE to the NCD programme/store with numbers: lumps found, cases of unconsciousness, hospital days. MEANWHILE: own needle for ONE person only (NEVER share: hepatitis, HIV), cap on, change daily. BIN for sharps. TRAIN all: feel at every visit: a line on the card: 'SITES felt □'.",
     "options": [
      {
       "t": "Count the lumps in all patients on insulin this month, and with the numbers apply for one needle per day; add a line 'sites felt' to the card",
       "ok": true,
       "why": "14 of 22. The number convinced somebody.",
       "ref": "Lipohypertrophy chapter, bt note (needle reuse; palpate sites; advocate adequate supply through the NCD programme)"
      },
      {
       "t": "Say that it can't be helped",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Then we'll go on paying in ambulances."
      },
      {
       "t": "Two patients share a needle",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Hepatitis and HIV thrown in for free."
      },
      {
       "t": "Boil the needles",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It bends the tip and blocks the hole."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dents instead of hills",
     "q": "A man, 48, HIV medicines since 2008 (with zidovudine), comes with sunken cheeks, thin arms, a big belly and triglycerides 900. What's the thought?",
     "sec": "ddx",
     "teach": "FAT in the wrong place: HIV: old medicines (ZIDOVUDINE, stavudine: cheeks/arms gone; old protease blockers: belly, neck): SWITCH to TENOFOVIR + LAMIVUDINE + DOLUTEGRAVIR; virus load. FATS > 500: pancreas: FENOFIBRATE, diet, sugar. CUSHING ruled out (+ ritonavir + cortisone spray!). BORN: muscular thin girl, very insulin resistant: genetic. FACE: self-image, filler.",
     "options": [
      {
       "t": "Change of the old HIV medicine to a modern combination, treat fats and sugar",
       "ok": true,
       "why": "The virus was well controlled, the price was in his face.",
       "ref": "Lipohypertrophy chapter, subtitle (HIV-associated: stavudine and zidovudine lipoatrophy; switch to dolutegravir-based ART), glance"
      },
      {
       "t": "Stop the HIV medicines",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The virus would be back in weeks."
      },
      {
       "t": "He should eat more",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It would only go to his belly."
      },
      {
       "t": "Cortisone cream on the cheeks",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It makes skin and fat even thinner."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Feels the hills.</b></li><li>High and dancing sugar on insulin: first feel the injection sites, then talk about the dose.</li><li>Never inject into the lump. When moving to healthy skin, reduce the dose by about a fifth and measure often.</li><li>Four fields, a finger's breadth apart, short new needle.</li><li>Count the lumps in your clinic: numbers get needles.</li></ul>"
  });
})();
