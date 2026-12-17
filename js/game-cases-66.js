/* Clinical Quest cases, set 66 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   diabetic retinopathy screening, xerophthalmia after measles, thyroid eye disease, acute flaccid paralysis surveillance, COVID-19.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Diabetic retinopathy ===================== */
  add({
    id: "dr-never-screened-tsirang", chapter: "diabetic-retinopathy", chapterTitle: "Diabetic Retinopathy & Diabetic Macular Oedema",
    title: "He reads well — so why look?", teaser: "A farmer with nine years of diabetes has never had his eyes checked and says his reading is fine. After dilating drops you see what he can't feel yet.", specialty: "Ophthalmology", hue: 200, level: 3, diff: 3, band: 3,
    badge: "Dilate Every Diabetic", diagnosis: "Severe NPDR with left diabetic macular oedema",
    patient: "Dorji, 52, farmer, type 2 diabetes 9 years", setting: "District hospital NCD clinic, Tsirang",
    vitals: { BP: "160/96", HbA1c: "10.5%", "Acuity R/L": "6/6 · 6/9", Glucose: "13 mmol/L" }, start: 55, target: 145,
    objectives: [
      { t: "Screen with a dilated fundus exam and stage", stages: [3] },
      { t: "Refer correctly and control risk factors", stages: [4] },
      { t: "Avoid common mistakes", stages: [6] }
    ],
    pitfalls: [
      { id: "no-dilate", t: "Skipping dilation." },
      { id: "fast-hba1c", t: "Crashing HbA1c without eye checks." },
      { id: "stop-aspirin", t: "Stopping aspirin for retinopathy." }
    ],
    intro: "<p>Dorji, 52, has had <b>type 2 diabetes for 9 years</b> and <b>never had an eye exam</b>. He reads well.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Vision", a: "<b>Reads well; no symptoms.</b>", k: "key", why: "Sight-threatening disease is silent.", sec: "glance" },
        { t: "Previous eye checks", a: "<b>None.</b>", k: "key", why: "Type 2: screen at diagnosis then yearly.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Dilated fundus (tropicamide 1%)", a: "<b>Dot-and-blot haemorrhages in all four quadrants; ring of hard exudates near the left fovea.</b>", k: "key", why: "Severe NPDR (4-2-1) with macular oedema.", sec: "presentation" },
        { t: "Visual acuity each eye", a: "6/6 right, 6/9 left.", k: "ok", why: "Baseline.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "HbA1c, lipids, creatinine, urine ACR", tier: 2, tat: 120, a: "<b>HbA1c 10.5%; LDL 3.6.</b>", k: "key", why: "Risk factors to control.", sec: "manage" }
      ] },
      { type: "choose", tag: "Stage", q: "Haemorrhages in four quadrants, exudates near the left fovea.", sec: "presentation",
        teach: "Screen type 2 at diagnosis then yearly: dilate (tropicamide 1%) and examine or photograph. Stages: no DR → mild → moderate → severe NPDR (4-2-1 rule) → PDR; macular oedema present or absent.",
        options: [
          { t: "Severe NPDR with left macular oedema", ok: true, why: "Four-quadrant haemorrhages and foveal exudates.", ref: "ADA 2026; Wilkinson 2003" },
          { t: "Normal — he reads well", ok: false, harm: 25, why: "Symptoms appear late in retinopathy." },
          { t: "Mild NPDR — review in 2 years", ok: false, harm: 20, why: "Four-quadrant haemorrhages = severe." },
          { t: "Undilated look is enough", ok: false, harm: 15, pit: "no-dilate", why: "Dilate to see the whole retina." }
        ] },
      { type: "choose", tag: "Refer", q: "Plan?", sec: "manage", heal: 15,
        teach: "Refer promptly: any macular oedema, moderate or worse NPDR, or any PDR (ADA 12.9). Glucose, BP and lipids for all; statins reduce sight-threatening DR. Eye team: anti-VEGF for centre-involving oedema, laser for high-risk PDR.",
        options: [
          { t: "Prompt eye-department referral; intensify glucose gradually; add amlodipine; statin", ok: true, why: "Oedema and severe NPDR need eye treatment.", ref: "ADA 2026" },
          { t: "Recheck in a year", ok: false, harm: 25, why: "Macular oedema needs prompt referral." },
          { t: "Glasses prescription only", ok: false, harm: 20, why: "Oedema isn't fixed by glasses." },
          { t: "Insulin to drop HbA1c to 6% in a month, no eye follow-up", ok: false, harm: 20, pit: "fast-hba1c", why: "Rapid falls can cause early worsening." }
        ] },
      { type: "choose", tag: "Why?", q: "How does diabetes cause new vessels later?", sec: "patho",
        teach: "Hyperglycaemia damages and closes capillaries; leaky vessels → microaneurysms, haemorrhages, exudates, macular oedema; closed vessels → ischaemic retina makes VEGF → new vessels that bleed.",
        options: [
          { t: "Closed capillaries starve the retina, which releases VEGF and grows fragile new vessels", ok: true, why: "Explains anti-VEGF and laser.", ref: "Chapter" },
          { t: "Sugar crystals in the eye", ok: false, why: "Vascular damage and VEGF." },
          { t: "Infection", ok: false, why: "It is microvascular disease." },
          { t: "High eye pressure", ok: false, why: "Raised eye pressure is glaucoma." }
        ] },
      { type: "choose", tag: "Myths", q: "He takes aspirin for heart disease. Which is right?", sec: "manage",
        teach: "Retinopathy is not a reason to stop aspirin (ADA 12.14). Same-day referral: sudden vision loss, vitreous haemorrhage.",
        options: [
          { t: "Keep aspirin; urgent same-day referral if sudden vision loss", ok: true, why: "Aspirin doesn't worsen retinal bleeding.", ref: "ADA 12.14" },
          { t: "Stop aspirin because of the haemorrhages", ok: false, harm: 20, pit: "stop-aspirin", why: "Retinopathy isn't a reason to stop." },
          { t: "Sudden vision loss can wait for clinic", ok: false, harm: 25, why: "Sudden vision loss needs same-day referral." },
          { t: "Annual exams only for type 1", ok: false, harm: 15, why: "Type 2 yearly from diagnosis." }
        ] }
    ],
    debrief: `<ul><li><b>Silent until late</b> — dilate and look: type 2 at diagnosis then yearly.</li>
      <li><b>Refer:</b> any macular oedema, moderate+ NPDR, any PDR; same day for sudden loss.</li>
      <li><b>Control glucose (gradually), BP, lipids;</b> statins help.</li>
      <li><b>Keep aspirin</b> — retinopathy isn't a reason to stop.</li></ul>`
  });

  /* ===================== 2. Xerophthalmia ===================== */
  add({
    id: "xerophthalmia-after-measles", chapter: "vitamin-a-eye", chapterTitle: "Vitamin A Deficiency & Xerophthalmia",
    title: "He stopped playing at dusk", teaser: "A 3-year-old with severe wasting two weeks after measles keeps his eyes shut. His mother says he stopped playing outside in the evening. One cornea is hazy — he could lose that eye this week.", specialty: "Paediatrics", hue: 50, level: 3, diff: 3, band: 3,
    badge: "Vitamin A Today", diagnosis: "Xerophthalmia (X2) with severe acute malnutrition",
    patient: "Tashi, 3, 9 kg", setting: "District hospital paediatric ward, Zhemgang",
    vitals: { Temp: "37.4 °C", HR: "128", MUAC: "10.8 cm", Weight: "9 kg" }, start: 40, target: 145,
    objectives: [
      { t: "Recognise and grade xerophthalmia", stages: [3] },
      { t: "Give vitamin A by age, day 1, 2 and 14", stages: [4] },
      { t: "Protect the cornea and treat the cause", stages: [6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Vitamin A dose errors." },
      { id: "press-eye", t: "Pressing on the eye." },
      { id: "skip-programme", t: "Skipping because of a recent programme dose." }
    ],
    intro: "<p>Tashi, 3, is admitted with <b>severe wasting two weeks after measles</b>. He <b>stopped playing outside in the evening</b> and keeps his eyes closed.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Night vision", a: "<b>Stumbles and won't play after dusk.</b>", k: "key", why: "Night blindness — earliest sign.", sec: "glance" },
        { t: "Recent illness", a: "<b>Measles 2 weeks ago; diarrhoea.</b>", k: "key", why: "Measles and diarrhoea deplete vitamin A.", sec: "glance" },
        { t: "Last vitamin A dose", a: "Programme dose 2 months ago.", k: "ok", why: "Treat anyway.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Examine gently.", items: [
        { t: "Conjunctivae", a: "<b>Dry, wrinkled; foamy white patch by the left cornea (Bitot spot).</b>", k: "key", why: "X1A/X1B.", sec: "presentation" },
        { t: "Right cornea", a: "<b>Hazy, dry.</b>", k: "key", why: "Corneal xerosis (X2) — emergency.", sec: "presentation" },
        { t: "Nutrition", a: "MUAC 10.8 cm, visible wasting.", k: "ok", why: "SAM.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose", tier: 1, tat: 2, a: "<b>3.6 mmol/L.</b>", k: "key", why: "SAM protocol.", sec: "manage" },
        { t: "Serum retinol", tier: 3, tat: 4320, a: "Not needed to treat.", k: "low", why: "Treat clinically today.", sec: "manage" }
      ] },
      { type: "choose", tag: "Grade", q: "Night blindness, Bitot spot, hazy right cornea.", sec: "glance",
        teach: "WHO: XN night blindness → X1A conjunctival xerosis → X1B Bitot spots → X2 corneal xerosis → X3 ulcer/keratomalacia → XS scar. Prompt treatment usually saves full sight up to corneal xerosis.",
        options: [
          { t: "Xerophthalmia with corneal xerosis (X2) — emergency", ok: true, why: "A hazy dry cornea is grade X2.", ref: "WHO 2014; Bhutan IMNCI" },
          { t: "Conjunctivitis — eye drops only", ok: false, harm: 25, why: "Dry, not wet; vitamin A deficiency." },
          { t: "Pterygium", ok: false, harm: 15, why: "Bitot spot in a child after measles." },
          { t: "Measles keratitis — no vitamin A", ok: false, harm: 25, why: "Vitamin A is the key treatment." }
        ] },
      { type: "choose", tag: "Treat", q: "Aged 3 (over 12 months). Vitamin A?", sec: "manage", heal: 15,
        teach: "Over 12 months: 200,000 IU on day 1, day 2 and day 14 (6–12 months 100,000 IU; under 6 months 50,000 IU). A recent programme dose doesn't change this — treatment, not supplementation.",
        options: [
          { t: "Vitamin A 200,000 IU today, tomorrow and on day 14", ok: true, why: "This is the treatment dose by age.", ref: "Bhutan IMNCI 2024; WHO" },
          { t: "2,000,000 IU once", ok: false, harm: 35, pit: "dose-error", why: "A tenfold dose is toxic to the child." },
          { t: "No dose — he had one 2 months ago", ok: false, harm: 25, pit: "skip-programme", why: "Still treat — day 1, 2, 14." },
          { t: "50,000 IU once", ok: false, harm: 20, pit: "dose-error", why: "Under-dose; 200,000 IU × 3." }
        ] },
      { type: "choose", tag: "Why?", q: "Why night blindness first?", sec: "patho",
        teach: "Low retinol → less rhodopsin in retinal rods → night blindness (reverses in 1–2 days with vitamin A); surface linings keratinise → dry conjunctiva, Bitot spots → corneal xerosis → ulcer.",
        options: [
          { t: "Rods need vitamin A to make rhodopsin for dim-light vision", ok: true, why: "Explains the earliest sign.", ref: "WHO" },
          { t: "The cornea goes first", ok: false, why: "The retinal rods are affected first." },
          { t: "Measles virus in the retina", ok: false, why: "It is vitamin A depletion." },
          { t: "Cataract", ok: false, why: "It is rhodopsin deficiency." }
        ] },
      { type: "choose", tag: "Cornea", q: "Right cornea care and the rest?", sec: "manage",
        teach: "Cornea involved: chloramphenicol or ciprofloxacin drops 2–3-hourly, atropine 1% three times a day, 7–10 days; saline-soaked pad and bandage; examine very gently — no pressure; refer X3 to ophthalmology. Treat SAM fully (F-75, antibiotics, micronutrients).",
        options: [
          { t: "Chloramphenicol drops 2–3-hourly, atropine 1%, saline pad; no pressure on the eye; full SAM protocol", ok: true, why: "Saves the cornea and treats the cause.", ref: "Bhutan IMNCI" },
          { t: "Force the lids open to examine", ok: false, harm: 25, pit: "press-eye", why: "The softened eye can rupture." },
          { t: "Eye care but no nutrition treatment", ok: false, harm: 20, why: "SAM must be treated as well." },
          { t: "Steroid eye drops", ok: false, harm: 20, why: "Antibiotic and atropine drops." }
        ] }
    ],
    debrief: `<ul><li><b>Night blindness</b> is the earliest sign; Bitot spots, corneal xerosis follow.</li>
      <li><b>Vitamin A by age</b> on day 1, 2 and 14 (200,000 IU over 12 months).</li>
      <li><b>Cornea involved:</b> antibiotic drops, atropine, pad; never press the eye.</li>
      <li><b>Treat SAM, measles, diarrhoea;</b> 6-monthly supplementation from 6 months.</li></ul>`
  });

  /* ===================== 3. Thyroid eye disease ===================== */
  add({
    id: "ted-smoker-graves", chapter: "thyroid-eye-disease", chapterTitle: "Thyroid eye disease (Graves orbitopathy)",
    title: "Swollen lids and double vision", teaser: "A 38-year-old smoker with Graves disease has red, swollen eyelids, pain on moving her eyes and double vision looking up. She's booked for radioiodine next week. Three things need to change.", specialty: "Endocrinology", hue: 300, level: 3, diff: 3, band: 3,
    badge: "Score It, Stop Smoking", diagnosis: "Active moderate-to-severe thyroid eye disease",
    patient: "Woman, 38, Graves disease, smoker", setting: "District hospital medical OPD, Gelephu",
    vitals: { HR: "92", BP: "128/78", CAS: "5/7", Acuity: "6/6 both" }, start: 50, target: 145,
    objectives: [
      { t: "Score activity and severity", stages: [3] },
      { t: "Refer active disease; stop smoking; defer radioiodine", stages: [4] },
      { t: "Recognise optic neuropathy", stages: [6] }
    ],
    pitfalls: [
      { id: "rai", t: "Radioiodine in active TED." },
      { id: "smoking", t: "Ignoring smoking." },
      { id: "dose-error", t: "Steroid dose errors." }
    ],
    intro: "<p>A 38-year-old smoker with <b>Graves disease</b> on carbimazole has <b>red swollen eyelids</b>, <b>pain on eye movement</b> and <b>double vision looking up</b>. Radioiodine is booked for next week.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Smoking", a: "<b>10 cigarettes a day.</b>", k: "key", why: "Up to 10× risk; worse response.", sec: "glance" },
        { t: "Colour vision, blurring", a: "<b>Normal.</b>", k: "key", why: "Optic neuropathy screen.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Activity signs", a: "<b>Lid redness and swelling, chemosis, caruncle swelling, pain on movement.</b>", k: "key", why: "CAS 5/7 = active.", sec: "glance" },
        { t: "Eye movements", a: "<b>Restricted upgaze, diplopia.</b>", k: "key", why: "Inferior rectus involvement.", sec: "presentation" },
        { t: "Pupils", a: "No RAPD.", k: "ok", why: "RAPD suggests optic neuropathy.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "TFTs", tier: 2, tat: 120, a: "<b>Free T4 mildly high.</b>", k: "key", why: "Restore euthyroidism.", sec: "manage" },
        { t: "LFT, glucose (before IV steroid)", tier: 2, tat: 120, a: "Normal.", k: "ok", why: "IV methylprednisolone safety.", sec: "manage" }
      ] },
      { type: "choose", tag: "Score", q: "CAS 5/7, diplopia, vision normal.", sec: "glance",
        teach: "Score activity (CAS ≥ 3/7 = active) and severity (mild, moderate-to-severe, sight-threatening) at every visit. Diplopia and marked soft-tissue involvement = moderate-to-severe.",
        options: [
          { t: "Active, moderate-to-severe TED", ok: true, why: "CAS 3 or more with diplopia.", ref: "EUGOGO/ATA-ETA" },
          { t: "Mild inactive — lubricants only", ok: false, harm: 20, why: "CAS 5 with diplopia is not mild." },
          { t: "Sight-threatening", ok: false, harm: 5, why: "Vision, colours and pupils are normal." },
          { t: "Allergic conjunctivitis", ok: false, harm: 15, why: "Graves with proptosis signs." }
        ] },
      { type: "choose", tag: "Plan", q: "Plan?", sec: "manage", heal: 15,
        teach: "Stop smoking; restore euthyroidism with carbimazole; radioiodine — avoid in active TED (worsens TED in 10–30%); refer for IV methylprednisolone 500 mg weekly × 6 then 250 mg weekly × 6 (4.5 g; never > 8 g); eye lubricants, tape lids, raise head of bed.",
        options: [
          { t: "Stop smoking; continue carbimazole; defer radioiodine; refer for IV methylprednisolone (4.5 g course); lubricants", ok: true, why: "Each step protects the eyes.", ref: "EUGOGO/ATA-ETA" },
          { t: "Proceed with radioiodine next week", ok: false, harm: 25, pit: "rai", why: "Radioiodine worsens active TED." },
          { t: "Methylprednisolone 5,000 mg weekly", ok: false, harm: 35, pit: "dose-error", why: "Tenfold — 500 mg weekly; > 8 g risks liver failure." },
          { t: "Smoking doesn't matter", ok: false, harm: 20, pit: "smoking", why: "Smoking is the main modifiable factor." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do the eyes bulge?", sec: "patho",
        teach: "TSH-receptor and IGF-1 receptor antibodies act on orbital fibroblasts → inflammation, muscle and fat swelling, glycosaminoglycans → orbital volume rises → proptosis; later fibrosis → restriction.",
        options: [
          { t: "Antibodies inflame orbital fat and muscle, which swell inside the bony orbit", ok: true, why: "Explains proptosis and diplopia.", ref: "Merck" },
          { t: "High thyroxine pushes the eyes", ok: false, why: "Autoimmune orbital inflammation." },
          { t: "Tumour behind the eye", ok: false, why: "Bilateral Graves orbitopathy." },
          { t: "Smoking damage to the lens", ok: false, why: "It is orbital inflammation." }
        ] },
      { type: "choose", tag: "Warning", scene: "<p><b>Two weeks later</b> she says colours look washed out in the right eye.</p>", q: "Now?", sec: "manage",
        teach: "Optic neuropathy (red desaturation, blurred vision, field loss, RAPD) — may occur without much proptosis. Sight-threatening: same-day ophthalmology; IV methylprednisolone 500–1000 mg for 3 days; urgent decompression if no response.",
        options: [
          { t: "Possible optic neuropathy — same-day ophthalmology", ok: true, why: "This is sight-threatening TED.", ref: "EUGOGO/ATA-ETA" },
          { t: "Review at next clinic", ok: false, harm: 30, why: "Vision can be lost within days." },
          { t: "Lubricant drops only", ok: false, harm: 25, why: "Optic neuropathy needs urgent treatment." },
          { t: "Selenium and wait", ok: false, harm: 25, why: "Selenium is for mild disease." }
        ] }
    ],
    debrief: `<ul><li><b>Score activity (CAS ≥ 3) and severity</b> every visit.</li>
      <li><b>Stop smoking,</b> restore euthyroidism; avoid radioiodine in active TED.</li>
      <li><b>Moderate-severe active:</b> IV methylprednisolone 4.5 g/12 weeks (never &gt; 8 g).</li>
      <li><b>Washed-out colours, blur, RAPD</b> → same-day ophthalmology.</li></ul>`
  });

  /* ===================== 4. Acute flaccid paralysis ===================== */
  add({
    id: "afp-gelephu-girl", chapter: "polio-afp", chapterTitle: "Polio and acute flaccid paralysis (AFP)",
    title: "She can't stand on her right leg", teaser: "A 4-year-old had fever for two days and now can't stand on her right leg. She's fully vaccinated, and the paediatrician thinks it's GBS. It's still AFP — and Bhutan stays polio-free only if you report it.", specialty: "Public health", hue: 180, level: 3, diff: 3, band: 3,
    badge: "Every Floppy Child Is Reported", diagnosis: "Acute flaccid paralysis (polio to be excluded)",
    patient: "Girl, 4, fully vaccinated", setting: "District hospital paediatric ward, Gelephu",
    vitals: { Temp: "37.9 °C", HR: "112", RR: "24", SpO2: "98%" }, start: 50, target: 145,
    objectives: [
      { t: "Apply the AFP case definition", stages: [3] },
      { t: "Report and collect stools correctly", stages: [4] },
      { t: "Avoid harm and follow up", stages: [6] }
    ],
    pitfalls: [
      { id: "no-report", t: "Not reporting because it's 'GBS'." },
      { id: "im-inj", t: "IM injections." },
      { id: "bad-stool", t: "Wrong stool collection." }
    ],
    intro: "<p>A 4-year-old had <b>fever for two days</b> and now <b>cannot stand on her right leg</b>. She is fully vaccinated.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Onset", a: "<b>Weakness began yesterday after fever.</b>", k: "key", why: "Acute onset.", sec: "glance" },
        { t: "Vaccination", a: "Fully vaccinated.", k: "ok", why: "Doesn't remove the need to report.", sec: "glance" },
        { t: "Recent injections", a: "None.", k: "ok", why: "Traumatic neuritis is in the definition.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Right leg", a: "<b>Flaccid, proximal weakness; knee jerk absent.</b>", k: "key", why: "Flaccid paralysis.", sec: "presentation" },
        { t: "Sensation", a: "<b>Normal.</b>", k: "key", why: "Polio spares sensation.", sec: "presentation" },
        { t: "Breathing, swallowing", a: "Normal.", k: "key", why: "Bulbar/respiratory involvement needs admission.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Stool 1 now, stool 2 ≥ 24 h later", tier: 3, tat: 10080, a: "<b>8–10 g each, kept at 4–8 °C, to EPI within 72 h.</b>", k: "key", why: "Two adequate stools within 14 days.", sec: "glance" }
      ] },
      { type: "choose", tag: "Define", q: "Under 15, acute flaccid weakness, likely GBS per paediatrician.", sec: "glance",
        teach: "AFP case definition: any child under 15 with acute flaccid paralysis (including GBS, transverse myelitis, flaccid hemiplegia, traumatic neuritis), or anyone with paralytic illness if polio is suspected.",
        options: [
          { t: "AFP case — report regardless of the likely cause", ok: true, why: "Every floppy child under 15 is reported.", ref: "Bhutan EPI surveillance guideline" },
          { t: "GBS — not reportable", ok: false, harm: 25, pit: "no-report", why: "GBS is included in the AFP definition." },
          { t: "Vaccinated — polio impossible, skip", ok: false, harm: 25, pit: "no-report", why: "Surveillance needs every case." },
          { t: "Hysterical weakness", ok: false, harm: 20, why: "An absent reflex means organic disease." }
        ] },
      { type: "choose", tag: "Report", q: "Now?", sec: "manage", heal: 15,
        teach: "Report immediately through NEWARS; case investigation form; stool 1 now and stool 2 at least 24 h later within 14 days (up to 60 if late), 8–10 g each, 4–8 °C, to EPI within 72 h. Avoid IM injections and massage. Isolated limb paralysis: rest, positioning, passive exercises.",
        options: [
          { t: "NEWARS report today; case form; two stools ≥ 24 h apart, 4–8 °C, to EPI within 72 h; no IM injections", ok: true, why: "Correct surveillance and safe care.", ref: "Bhutan EPI surveillance guideline" },
          { t: "One stool next week", ok: false, harm: 20, pit: "bad-stool", why: "Two stools ≥ 24 h apart, early." },
          { t: "IM vitamin injections for weakness", ok: false, harm: 25, pit: "im-inj", why: "IM injections can provoke paralysis." },
          { t: "Report at the end of the month", ok: false, harm: 20, pit: "no-report", why: "AFP must be reported immediately." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does polio weaken but not numb?", sec: "patho",
        teach: "Virus multiplies in throat and gut; in a few it invades the CNS and destroys anterior horn (motor) cells — flaccid, asymmetric weakness with normal sensation.",
        options: [
          { t: "It destroys motor (anterior horn) cells, sparing sensory pathways", ok: true, why: "Explains normal sensation.", ref: "Chapter" },
          { t: "It damages muscle directly", ok: false, why: "It targets anterior horn cells." },
          { t: "It affects the brain's sensory cortex", ok: false, why: "It targets motor neurones." },
          { t: "It's an allergy to vaccine", ok: false, why: "Viral motor neurone injury." }
        ] },
      { type: "choose", tag: "Follow-up", q: "Which is right next?", sec: "manage",
        teach: "Examine at 60 days for residual weakness. Hot case (under 5 + fever at onset + asymmetric proximal paralysis + incomplete vaccination) → notify the national polio unit immediately. Bulbar or respiratory involvement → admit, airway support.",
        options: [
          { t: "60-day re-examination; physiotherapy; admit if breathing or swallowing worsens", ok: true, why: "Completes surveillance and care.", ref: "Bhutan EPI surveillance guideline" },
          { t: "No follow-up if stools are sent", ok: false, harm: 15, why: "60-day exam for residual weakness." },
          { t: "Massage the leg daily", ok: false, harm: 15, pit: "im-inj", why: "Avoid massage in the acute phase." },
          { t: "Ignore new swallowing trouble", ok: false, harm: 30, why: "Bulbar involvement needs admission." }
        ] }
    ],
    debrief: `<ul><li><b>Any child under 15 with AFP</b> (GBS included) is reported via NEWARS immediately.</li>
      <li><b>Two stools ≥ 24 h apart</b> within 14 days, 8–10 g, 4–8 °C, to EPI.</li>
      <li><b>No IM injections or massage</b> acutely.</li>
      <li><b>60-day follow-up;</b> hot case → national unit now.</li></ul>`
  });

  /* ===================== 5. COVID-19 ===================== */
  add({
    id: "covid-high-risk-trashigang", chapter: "covid-19", chapterTitle: "COVID-19 and influenza — all ages",
    title: "Positive, but saturating 95%", teaser: "A 68-year-old with diabetes and heart failure tests positive for COVID-19 on day 2. Her oxygen is 95% and her chest is clear. Steroids and antibiotics would be easy to give — and wrong.", specialty: "Infectious disease", hue: 150, level: 3, diff: 3, band: 3,
    badge: "Right Drug, Right Phase", diagnosis: "Non-severe COVID-19 in a high-risk patient",
    patient: "Woman, 68, diabetes and heart failure", setting: "District hospital flu clinic, Trashigang",
    vitals: { SpO2: "95%", RR: "20", Temp: "38.1 °C", HR: "92" }, start: 55, target: 145,
    objectives: [
      { t: "Grade severity by WHO", stages: [3] },
      { t: "Treat non-severe high-risk disease correctly", stages: [4] },
      { t: "Treat severe COVID-19", stages: [6] }
    ],
    pitfalls: [
      { id: "dex-early", t: "Dexamethasone in non-severe disease." },
      { id: "abx", t: "Routine antibiotics." },
      { id: "interaction", t: "Ignoring ritonavir interactions." }
    ],
    intro: "<p>A 68-year-old with <b>diabetes and heart failure</b> has had <b>fever and cough for 2 days</b>; rapid antigen is <b>positive for COVID-19</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Breathlessness", a: "<b>None.</b>", k: "key", why: "Danger sign absent.", sec: "presentation" },
        { t: "Medicines", a: "<b>Atorvastatin, metformin, furosemide, enalapril.</b>", k: "key", why: "Ritonavir interacts with statins.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "SpO₂ and RR", a: "<b>95%, RR 20.</b>", k: "key", why: "Not severe.", sec: "glance" },
        { t: "Chest", a: "Clear.", k: "ok", why: "No pneumonia signs.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Creatinine", tier: 2, tat: 60, a: "<b>eGFR 70.</b>", k: "key", why: "Antiviral dose depends on kidney function.", sec: "manage" },
        { t: "Chest X-ray", tier: 2, tat: 30, a: "Not needed.", k: "low", why: "Clinically non-severe.", sec: "glance" }
      ] },
      { type: "choose", tag: "Grade", q: "SpO₂ 95%, RR 20, chest clear, day 2.", sec: "glance",
        teach: "Severe = SpO₂ < 90% on air, signs of pneumonia, or severe distress (RR > 30 adults). Critical = ARDS, sepsis, shock, ventilation. COVID-19 hypoxia may be silent — measure SpO₂.",
        options: [
          { t: "Non-severe COVID-19, high risk", ok: true, why: "SpO₂ ≥ 90%, no distress; comorbidities.", ref: "WHO" },
          { t: "Severe — admit for dexamethasone", ok: false, harm: 20, pit: "dex-early", why: "Not severe by WHO criteria." },
          { t: "Critical", ok: false, harm: 15, why: "No ARDS, sepsis or shock." },
          { t: "Bacterial pneumonia", ok: false, harm: 15, why: "Clear chest, antigen positive." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage", heal: 15,
        teach: "Non-severe, high risk: nirmatrelvir 300 mg + ritonavir 100 mg twice daily for 5 days, within 5 days of symptoms — check interactions (statins: hold atorvastatin). Isolation, paracetamol, daily SpO₂; return if breathless. No dexamethasone, no antibiotics.",
        options: [
          { t: "Nirmatrelvir/ritonavir 5 days (hold atorvastatin); isolate; paracetamol; daily SpO₂; warning signs", ok: true, why: "Early antiviral for high risk, safely.", ref: "WHO" },
          { t: "Dexamethasone 6 mg now", ok: false, harm: 20, pit: "dex-early", why: "Only for severe or critical." },
          { t: "Amoxicillin to be safe", ok: false, harm: 15, pit: "abx", why: "No antibiotics without bacterial signs." },
          { t: "Start ritonavir and continue the statin unchanged", ok: false, harm: 20, pit: "interaction", why: "Major interaction — hold the statin." }
        ] },
      { type: "choose", tag: "Why?", q: "Why antivirals early but steroids late?", sec: "patho",
        teach: "Antivirals work best early while the virus replicates; anti-inflammatory drugs help later when hypoxia shows the inflammatory phase has begun.",
        options: [
          { t: "Early disease is viral replication; later hypoxia is inflammation", ok: true, why: "This matches drugs to the phase.", ref: "Chapter" },
          { t: "Steroids kill the virus", ok: false, why: "Steroids treat inflammation, not virus." },
          { t: "Antivirals work best late", ok: false, why: "Early, while replicating." },
          { t: "Order doesn't matter", ok: false, why: "The disease phase matters." }
        ] },
      { type: "choose", tag: "Day 7", scene: "<p><b>Day 7:</b> SpO₂ 86% on air, RR 32.</p>", q: "Now?", sec: "manage",
        teach: "Severe: oxygen; dexamethasone 6 mg once daily for up to 10 days; consider baricitinib or tocilizumab; thromboprophylaxis.",
        options: [
          { t: "Admit; oxygen; dexamethasone 6 mg daily up to 10 days; thromboprophylaxis; consider baricitinib", ok: true, why: "Severe disease benefits from steroids.", ref: "WHO; RECOVERY" },
          { t: "Dexamethasone 60 mg daily", ok: false, harm: 30, why: "A tenfold error — 6 mg daily." },
          { t: "Continue home care", ok: false, harm: 30, why: "SpO₂ 86% is severe disease." },
          { t: "Start a new 5-day antiviral course only", ok: false, harm: 20, why: "Severe phase needs steroids and oxygen." }
        ] }
    ],
    debrief: `<ul><li><b>Severe = SpO₂ &lt; 90%,</b> pneumonia signs or RR &gt; 30.</li>
      <li><b>Non-severe high risk:</b> nirmatrelvir/ritonavir within 5 days — check interactions.</li>
      <li><b>No dexamethasone or antibiotics</b> in non-severe disease.</li>
      <li><b>Severe:</b> oxygen, dexamethasone 6 mg, thromboprophylaxis, ± baricitinib/tocilizumab.</li></ul>`
  });
})();
