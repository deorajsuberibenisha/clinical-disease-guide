/* Clinical Quest cases, set 275 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — nose, airway and mouth in
   children and adults. A snoring 4-year-old in Paro with apnoeas (adenotonsillectomy), a 3-year-old's wet cough
   after a choking episode, rebound congestion from weeks of oxymetazoline (and clear fluid after a head injury),
   vasomotor rhinitis triggered by cold air and ema datshi, and a tongue-tied newborn with sore nipples.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are
   labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Adenoids / OSA ===================== */
  add({
    id: "adenoid-paro-4y-apnoea-glue-ear", chapter: "adenoid-snoring-child", chapterTitle: "Adenoids, Snoring and Sleep Apnoea — Children",
    title: "He stops breathing in his sleep", teaser: "A 4-year-old boy in Paro snores loudly every night and his mother has seen him stop breathing and gasp. He breathes through his mouth, talks 'through his nose' and has had three ear infections this year. His teacher says he is hyperactive and can't concentrate. He is not sleepy in the day.", specialty: "ENT / Paediatrics", hue: 190, level: 3, diff: 5, band: 6,
    badge: "Snore Pause Gasp", diagnosis: "Obstructive sleep apnoea from adenotonsillar hypertrophy",
    patient: "Boy, 4", setting: "ENT OPD, JDWNRH",
    vitals: { Tonsils: "grade 3", Voice: "hyponasal", Ears: "bilateral effusion", Growth: "10th centile" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Untreated OSA harms behaviour, learning and growth." },
    objectives: [
      { t: "Recognise OSA", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "High-risk children", stages: [7] }
    ],
    pitfalls: [
      { id: "sedate", t: "Sedatives/opioids or wrong drugs." },
      { id: "dismiss", t: "Dismissing as normal snoring." }
    ],
    intro: "<p>Nightly snoring with <b>witnessed pauses</b>, mouth breathing, hyponasal voice, <b>glue ear</b> and daytime hyperactivity.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Snoring, pauses, sleep, sweating, enuresis, day behaviour, allergy", a: "<b>Snores most nights; pauses and gasps; restless sweaty sleep; bed-wetting; morning headaches; hyperactive and poor concentration; no daytime sleepiness; no sneezing or itch.</b>", k: "key", min: 1, why: "Snoring, pauses, gasping, restless sleep, sweating, enuresis, behaviour problems.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mouth breathing, voice, tonsils, ears, growth, face", a: "<b>Mouth breathing; hyponasal voice; grade 3 tonsils; bilateral middle-ear effusions; weight on 10th centile; high-arched palate.</b>", k: "key", min: 1, why: "Mouth breathing, hyponasal voice, big tonsils, poor growth, glue ear.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Flexible nasopharyngoscopy (lateral neck X-ray if not tolerated)", tier: 2, tat: 60, a: "<b>Adenoids obstruct about 80% of the nasopharynx.</b>", k: "key", why: "Flexible nasopharyngoscopy is standard.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Child OSA ~2%, peak 2–6 years (adenoids largest then); commonest cause adenotonsillar enlargement; sleepiness less common than adults — behaviour, learning and growth problems usual clues.",
        options: [
          { t: "Obstructive sleep apnoea from enlarged adenoids and tonsils", ok: true, why: "Pauses, gasping and big adenoids and tonsils at peak age.", ref: "Adenoid chapter [2]" },
          { t: "Primary snoring — normal", ok: false, harm: 20, pit: "dismiss", why: "Witnessed apnoeas and day problems mean OSA." },
          { t: "ADHD only", ok: false, harm: 20, pit: "dismiss", why: "OSA can cause hyperactivity." },
          { t: "Velopharyngeal insufficiency", ok: false, harm: 10, why: "That causes hypernasal, not hyponasal, speech." }
        ] },
      { type: "choose", tag: "Why", q: "Why is he hyperactive rather than sleepy?", sec: "patho",
        teach: "Night: hypoxia, high CO2, broken sleep. Day: behaviour, learning, growth problems; sleepiness less common than adults. Blocked Eustachian tube → glue ear.",
        options: [
          { t: "Broken sleep and hypoxia show in children as behaviour and learning problems", ok: true, why: "The chapter's description of child OSA.", ref: "Adenoid chapter [2]" },
          { t: "It's unrelated to sleep", ok: false, harm: 15, pit: "dismiss", why: "Broken sleep drives day behaviour." },
          { t: "Children with OSA are always sleepy", ok: false, harm: 15, pit: "dismiss", why: "Sleepiness is less common in children." },
          { t: "Glue ear causes hyperactivity", ok: false, harm: 10, why: "Glue ear causes hearing loss." }
        ] },
      { type: "choose", tag: "Treat", q: "Main treatment?", sec: "manage",
        teach: "Adenotonsillectomy for OSA with enlarged tonsils/adenoids — usually effective in healthy children; children with OSA have more airway problems after surgery — monitor closely. Watchful waiting up to 6 months for mild OSA without daytime problems.",
        options: [
          { t: "Adenotonsillectomy, with close post-operative airway monitoring", ok: true, why: "Usually effective; OSA children need monitoring.", ref: "Adenoid chapter [1][2]" },
          { t: "Watchful waiting for 6 months", ok: false, harm: 15, pit: "dismiss", why: "He has daytime problems and apnoeas." },
          { t: "Oral steroids and antibiotics", ok: false, harm: 15, pit: "sedate", why: "Not usually indicated for OSA." },
          { t: "Adenoidectomy alone, no monitoring", ok: false, harm: 15, why: "Both are enlarged; post-op monitoring needed." }
        ] },
      { type: "choose", tag: "Medicines", multi: true, q: "Medicine rules — select all correct.", sec: "drugs",
        teach: "Nose first: saline rinses; intranasal steroid (fluticasone furoate, NEML) for allergic rhinitis. Avoid sedatives and opioids in children with OSA. Systemic steroids and antibiotics not usually indicated.",
        options: [
          { t: "Avoid sedatives and opioids in children with OSA", ok: true, why: "Sedatives and opioids worsen obstruction.", ref: "Adenoid chapter [2]" },
          { t: "Saline rinses; fluticasone furoate spray if allergic rhinitis", ok: true, why: "The chapter's nose-first measures.", ref: "Adenoid chapter [1][2]" },
          { t: "Systemic steroids are not usually indicated", ok: true, why: "Listed as not usually indicated.", ref: "Adenoid chapter [2]" },
          { t: "Codeine for post-operative pain", ok: false, harm: 25, pit: "sedate", why: "Opioids are to be avoided in child OSA." }
        ] },
      { type: "choose", tag: "High risk", scene: "<p>A <b>6-year-old with Down syndrome</b> snores with apnoeas; another child aged 14 is obese with OSA and small tonsils.</p>", q: "Approach?", sec: "populations",
        teach: "Down syndrome, cerebral palsy, craniofacial anomalies: high risk — specialist care. Obese adolescents: obesity dominant cause after adenoids shrink; weight loss; CPAP if surgery not possible or OSA persists.",
        options: [
          { t: "Specialist care for Down syndrome; weight loss ± CPAP for the obese teenager", ok: true, why: "The chapter's high-risk groups and options.", ref: "Adenoid chapter [2]" },
          { t: "Adenoidectomy for both, no follow-up", ok: false, harm: 15, why: "High-risk children need specialist care." },
          { t: "Sedate both for sleep", ok: false, harm: 25, pit: "sedate", why: "Sedatives worsen obstructive sleep apnoea." },
          { t: "Ignore — they will outgrow it", ok: false, harm: 20, pit: "dismiss", why: "Their sleep apnoea needs treatment." }
        ] }
    ],
    debrief: `<ul><li>Child OSA ~2%, peak 2–6 years; <b>behaviour, learning, growth</b> problems more than sleepiness.</li>
      <li>Snoring, pauses, gasps, enuresis; mouth breathing, hyponasal voice, glue ear.</li>
      <li>Adenotonsillectomy (monitor airway after); nose first: saline, fluticasone for allergy.</li>
      <li><b>No sedatives/opioids</b>; Down syndrome and craniofacial → specialist; obese teens → weight loss, CPAP.</li></ul>`
  });

  /* ===================== 2. Chronic wet cough ===================== */
  add({
    id: "wetcough-3y-choking-peanut-unilateral", chapter: "chronic-wet-cough-child", chapterTitle: "Chronic cough in children (wet cough, protracted bacterial bronchitis)",
    title: "A wet cough since the peanut", teaser: "A 3-year-old has had a wet cough for 6 weeks. His mother remembers he choked suddenly while eating peanuts just before it started. Two courses of cough syrup didn't help. There are reduced breath sounds and a wheeze on the right only.", specialty: "Paediatrics / Respiratory", hue: 200, level: 3, diff: 5, band: 6,
    badge: "Choking Is a Pointer", diagnosis: "Inhaled foreign body (right bronchus)",
    patient: "Boy, 3", setting: "Paediatric OPD, JDWNRH",
    vitals: { Duration: "6 weeks", Chest: "right-sided wheeze", Growth: "normal", "TB contact": "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "A retained foreign body causes lung damage and bronchiectasis." },
    objectives: [
      { t: "Spot the pointer", stages: [3, 4] },
      { t: "Act", stages: [5, 6] },
      { t: "PBB", stages: [7] }
    ],
    pitfalls: [
      { id: "syrup", t: "Cough syrups / missed pointer." },
      { id: "dose", t: "Dose error." }
    ],
    intro: "<p>Six weeks of wet cough that began with a <b>choking episode</b>; <b>unilateral</b> signs.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, wet or dry, choking, TB contact, growth, feeds, smoke", a: "<b>Sudden choking on peanuts then cough; wet; no TB contact; growing well; no cough with feeds; wood fire at home.</b>", k: "key", min: 1, why: "Sudden onset with choking is a pointer to foreign body.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Growth, clubbing, chest signs, ears, heart", a: "<b>Growth normal; no clubbing; reduced breath sounds and monophonic wheeze on the right.</b>", k: "key", min: 1, why: "Unilateral signs suggest foreign body.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Chest X-ray (inspiratory/expiratory)", tier: 2, tat: 60, a: "<b>Right-sided air trapping on expiration.</b>", k: "key", why: "CXR in most children with chronic cough.", sec: "invest" }
      ] },
      { type: "choose", tag: "Pointer", q: "Most likely cause?", sec: "ddx",
        teach: "Pointers: sudden onset with choking (foreign body), TB contact/weight loss, clubbing, poor growth, cough with feeds, paroxysms. Inhaled FB: sudden choking, unilateral signs.",
        options: [
          { t: "Inhaled foreign body", ok: true, why: "Choking at onset plus unilateral signs.", ref: "Wet cough chapter (Merck)" },
          { t: "Protracted bacterial bronchitis", ok: false, harm: 20, pit: "syrup", why: "PBB has no pointers; choking is a pointer." },
          { t: "Asthma", ok: false, harm: 15, why: "Unilateral fixed wheeze after choking." },
          { t: "Post-viral cough", ok: false, harm: 15, pit: "syrup", why: "Wet and persistent after choking." }
        ] },
      { type: "choose", tag: "Act", q: "Next?", sec: "manage",
        teach: "Treat the cause identified by pointers. STANDARD (not in chapter): suspected inhaled FB → bronchoscopy.",
        options: [
          { t: "Refer for bronchoscopy to remove the foreign body", ok: true, why: "STANDARD (not in chapter): rigid bronchoscopy removes inhaled foreign bodies." },
          { t: "Co-amoxiclav for 2 weeks and review", ok: false, harm: 20, pit: "syrup", why: "Antibiotics don't remove the peanut." },
          { t: "Cough syrup", ok: false, harm: 20, pit: "syrup", why: "No cough syrups; misses the cause." },
          { t: "Inhaled steroid trial", ok: false, harm: 20, why: "A steroid trial misses the foreign body." }
        ] },
      { type: "choose", tag: "Pointers", multi: true, q: "Other cough pointers — select all.", sec: "glance",
        teach: "TB contact, weight loss; clubbing; poor growth; cough with feeds (aspiration); paroxysms (pertussis); persistent wet cough despite 4 weeks antibiotics (bronchiectasis, CF, immunodeficiency).",
        options: [
          { t: "TB contact or weight loss", ok: true, why: "TB remains common — always ask.", ref: "Wet cough chapter (Merck; Bhutan note)" },
          { t: "Clubbing or poor growth", ok: true, why: "Suggest bronchiectasis, CF, immunodeficiency.", ref: "Wet cough chapter" },
          { t: "Paroxysms with whoop and vomiting", ok: true, why: "Paroxysms with whoop suggest pertussis.", ref: "Wet cough chapter (Merck)" },
          { t: "Cough that improves after a cold", ok: false, harm: 10, why: "That's post-viral, not a pointer." }
        ] },
      { type: "choose", tag: "PBB dose", q: "For a well child with wet cough and no pointers (14 kg), co-amoxiclav dose?", sec: "drugs",
        teach: "Co-amoxiclav 22.5 mg/kg (amoxicillin) twice daily × 2 weeks; if still wet, 2 more weeks; then refer. 14 kg × 22.5 = 315 mg twice daily.",
        options: [
          { t: "About 315 mg (amoxicillin) twice daily for 2 weeks (14 × 22.5)", ok: true, why: "The chapter's dose, worked out for 14 kg.", ref: "Wet cough chapter (KAAACI 2018)" },
          { t: "3,150 mg twice daily", ok: false, harm: 30, pit: "dose", why: "This is a tenfold overdose." },
          { t: "31.5 mg twice daily", ok: false, harm: 15, pit: "dose", why: "A tenth of the needed dose." },
          { t: "315 mg once for 3 days", ok: false, harm: 15, pit: "dose", why: "The course is 2 weeks twice daily." }
        ] },
      { type: "choose", tag: "Still wet", q: "Still wet after 4 weeks of antibiotics?", sec: "populations",
        teach: "If still wet after 2 weeks, further 2 weeks; if persists → refer (bronchiectasis, CF, immunodeficiency). No cough syrups, antihistamines or codeine.",
        options: [
          { t: "Refer — think bronchiectasis, cystic fibrosis or immunodeficiency", ok: true, why: "Persistent wet cough after 4 weeks needs referral.", ref: "Wet cough chapter (KAAACI 2018)" },
          { t: "Codeine linctus", ok: false, harm: 25, pit: "syrup", why: "Codeine is not used in children." },
          { t: "Antihistamine syrup", ok: false, harm: 15, pit: "syrup", why: "No cough syrups or antihistamines." },
          { t: "Antibiotics indefinitely", ok: false, harm: 15, why: "Refer after 4 weeks of antibiotics." }
        ] }
    ],
    debrief: `<ul><li>Chronic cough &gt; 4 weeks; <b>look for pointers</b>: choking, TB/weight loss, clubbing, poor growth, feeds, paroxysms.</li>
      <li><b>Choking + unilateral signs = foreign body</b> → bronchoscopy.</li>
      <li>Wet, well, no pointers (PBB): co-amoxiclav 22.5 mg/kg BD 2 weeks, 2 more if still wet, then refer.</li>
      <li>No cough syrups, antihistamines or codeine.</li></ul>`
  });

  /* ===================== 3. Rhinitis medicamentosa ===================== */
  add({
    id: "nose-oxymetazoline-weeks-rebound-csf", chapter: "nasal-obstruction", chapterTitle: "Blocked nose (nasal obstruction)",
    title: "The drops he can't stop", teaser: "A 35-year-old has used oxymetazoline drops three times a day for 2 months since a cold. His nose is now blocked whenever he stops, so he uses more. His brother, 28, has had a clear watery drip from one nostril since a head injury in a road crash a week ago.", specialty: "ENT", hue: 180, level: 3, diff: 5, band: 6,
    badge: "Max 3 Days", diagnosis: "Rhinitis medicamentosa (brother: CSF rhinorrhoea)",
    patient: "Man, 35 (and brother, 28)", setting: "ENT OPD, regional referral hospital",
    vitals: { Drops: "2 months", Mucosa: "red, swollen", Discharge: "none", Brother: "clear one-sided drip" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Continued drops perpetuate rebound; CSF leak risks meningitis." },
    objectives: [
      { t: "Recognise rebound", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Red flags", stages: [7] }
    ],
    pitfalls: [
      { id: "drops", t: "More decongestant." },
      { id: "csf", t: "Missing CSF leak or tumour." }
    ],
    intro: "<p>Blocked nose that rebounds whenever <b>2 months of oxymetazoline</b> are stopped.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drops/sprays, duration, side, discharge, triggers, trauma", a: "<b>Oxymetazoline TDS for 2 months; both sides blocked; no discharge, bleeding or facial pain; no allergy symptoms; no head injury.</b>", k: "key", min: 1, why: "Decongestant use beyond 3–5 days causes rebound.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mucosa, septum, polyps, foreign body", a: "<b>Red swollen turbinates both sides; septum straight; no polyps or mass.</b>", k: "key", min: 1, why: "Look with a light: mucosa, polyps, septum, foreign body.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical diagnosis", tier: 1, tat: 5, a: "<b>Clinical: rhinitis medicamentosa.</b>", k: "key", why: "Diagnosis rests on history of prolonged drops.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Rhinitis medicamentosa: decongestant > 3–5 days causes rebound congestion. Oxymetazoline is often used for weeks in Bhutan.",
        options: [
          { t: "Rhinitis medicamentosa (rebound congestion)", ok: true, why: "Prolonged decongestant use causes rebound.", ref: "Nasal obstruction chapter (Merck)" },
          { t: "Allergic rhinitis", ok: false, harm: 10, why: "No sneezing or itch; drops are the cause." },
          { t: "Nasal polyps", ok: false, harm: 10, why: "No polyps on examination." },
          { t: "Deviated septum", ok: false, harm: 10, why: "The septum is straight on examination." }
        ] },
      { type: "choose", tag: "Mechanism", q: "Why does stopping make it worse?", sec: "patho",
        teach: "Swollen turbinates from rebound vasodilatation.",
        options: [
          { t: "Rebound vasodilatation swells the turbinates once the drug wears off", ok: true, why: "This is the chapter's mechanism.", ref: "Nasal obstruction chapter" },
          { t: "Infection", ok: false, harm: 10, why: "There is no purulent discharge." },
          { t: "A tumour", ok: false, harm: 10, why: "It is bilateral with no mass seen." },
          { t: "Drops strengthen the nose", ok: false, harm: 15, pit: "drops", why: "They cause rebound swelling." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Plan — select all.", sec: "drugs",
        teach: "Rebound: stop drops; nasal steroid (fluticasone 2 sprays each nostril daily; takes 1–2 weeks). Saline irrigation. Decongestant no more than 3 days.",
        options: [
          { t: "Stop the oxymetazoline", ok: true, why: "Stopping the drops is essential.", ref: "Nasal obstruction chapter (Merck)" },
          { t: "Fluticasone 2 sprays each nostril daily (takes 1–2 weeks)", ok: true, why: "The chapter's dose and onset.", ref: "Nasal obstruction chapter (Merck)" },
          { t: "Saline irrigation", ok: true, why: "Listed supportive measure.", ref: "Nasal obstruction chapter" },
          { t: "Switch to xylometazoline for another month", ok: false, harm: 20, pit: "drops", why: "Another decongestant continues the rebound." }
        ] },
      { type: "choose", tag: "Future", q: "Future decongestant use?", sec: "manage",
        teach: "Decongestant (oxymetazoline 0.05%) no more than 3 days.",
        options: [
          { t: "No more than 3 days at a time", ok: true, why: "The chapter's limit to avoid rebound.", ref: "Nasal obstruction chapter (Merck)" },
          { t: "Up to 3 months", ok: false, harm: 20, pit: "drops", why: "Prolonged use causes rebound congestion." },
          { t: "Whenever blocked, indefinitely", ok: false, harm: 20, pit: "drops", why: "Prolonged use causes rebound congestion." },
          { t: "Use 0.5% for stronger effect", ok: false, harm: 25, pit: "drops", why: "Tenfold the 0.05% strength." }
        ] },
      { type: "choose", tag: "Brother", q: "The brother's clear one-sided drip after a head injury?", sec: "populations",
        teach: "Clear drip → CSF? (after head trauma). Red flags: one-sided bloody/purulent discharge (tumour, FB, sinusitis).",
        options: [
          { t: "Possible CSF leak — urgent referral (neurosurgery/ENT)", ok: true, why: "Clear fluid after head injury suggests CSF.", ref: "Nasal obstruction chapter; Nonallergic rhinitis chapter" },
          { t: "Oxymetazoline drops", ok: false, harm: 25, pit: "csf", why: "Decongestant drops miss a CSF leak." },
          { t: "Antihistamine for allergy", ok: false, harm: 20, pit: "csf", why: "Not allergy after trauma." },
          { t: "Blow the nose hard to clear it", ok: false, harm: 20, pit: "csf", why: "Risky with a skull base leak. STANDARD (not in chapter)." }
        ] }
    ],
    debrief: `<ul><li>Commonest blocked nose: cold and allergy.</li>
      <li><b>Decongestant &gt; 3–5 days → rebound</b> (rhinitis medicamentosa): stop drops, fluticasone 2 sprays each nostril daily (1–2 weeks to work).</li>
      <li>Decongestants max 3 days; cetirizine 10 mg for allergy.</li>
      <li>Red flags: one-sided bloody/purulent discharge (tumour, FB); <b>clear drip after head injury = CSF</b>.</li></ul>`
  });

  /* ===================== 4. Nonallergic rhinitis ===================== */
  add({
    id: "vasomotor-ema-datshi-cold-air-ipratropium", chapter: "nonallergic-rhinitis", chapterTitle: "Nonallergic rhinitis (vasomotor, drug-induced, pregnancy, atrophic)",
    title: "A runny nose with every meal", teaser: "A 48-year-old woman has a constantly dripping nose for 2 years, worse in cold winter air, with wood smoke, and every time she eats ema datshi. Little sneezing or itch. Allergy tests were negative. A pharmacist sold her montelukast. Her pregnant daughter, 32 weeks, has a blocked nose too.", specialty: "ENT", hue: 170, level: 3, diff: 5, band: 6,
    badge: "Drip Not Allergy", diagnosis: "Vasomotor and gustatory nonallergic rhinitis (daughter: rhinitis of pregnancy)",
    patient: "Woman, 48 (and daughter)", setting: "ENT OPD, JDWNRH",
    vitals: { Rhinorrhoea: "watery", Itch: "minimal", "Skin prick": "negative", Mucosa: "red-purple, turgid" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Wrong treatments waste money and add side effects." },
    objectives: [
      { t: "Not allergy", stages: [3, 4] },
      { t: "Targeted treatment", stages: [5, 6] },
      { t: "Special types", stages: [7] }
    ],
    pitfalls: [
      { id: "wrong", t: "Wrong medicine." },
      { id: "decong", t: "Decongestant overuse." }
    ],
    intro: "<p>Watery drip triggered by <b>cold air, smoke and spicy food</b>; negative allergy tests.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Triggers, itch, sneezing, seasonality, sprays, drugs", a: "<b>Triggers: cold dry air, wood smoke, ema datshi; drip more than block; little itch or sneezing; all year; no decongestant sprays.</b>", k: "key", min: 1, why: "Triggers cold/dry air, smells; little itch; gustatory with spicy food.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mucosa, polyps, septum, crusting", a: "<b>Bright red-purple turgid mucosa; no polyps, crusting or perforation; septum straight.</b>", k: "key", min: 1, why: "NAR mucosa is red-purple and turgid; exclude polyps, crusts, perforation.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Skin prick/specific IgE", tier: 2, tat: 60, a: "<b>Negative.</b>", k: "key", why: "Skin prick/IgE excludes allergy.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "NAR: chronic watery rhinorrhoea, post-nasal drip, congestion; triggers cold/dry air, smells, temperature; little itch; no allergen. Types: vasomotor (commonest), gustatory (spicy food), pregnancy, drug-induced, atrophic. Adults 30–60, mostly women.",
        options: [
          { t: "Vasomotor rhinitis with a gustatory component", ok: true, why: "Cold air, smoke and spicy-food triggers with negative allergy tests.", ref: "Nonallergic rhinitis chapter [1][2]" },
          { t: "Allergic rhinitis", ok: false, harm: 15, pit: "wrong", why: "Allergy tests are negative and itch is minimal." },
          { t: "Rhinitis medicamentosa", ok: false, harm: 10, why: "She uses no decongestant sprays." },
          { t: "Atrophic rhinitis", ok: false, harm: 10, why: "There are no crusts or foul smell." }
        ] },
      { type: "choose", tag: "Mechanism", q: "Why does ema datshi make her nose run?", sec: "patho",
        teach: "Sensory nerves (TRPV1) respond to cold, irritants and odours → substance P, CGRP → vasodilatation; parasympathetic overactivity drives watery rhinorrhoea.",
        options: [
          { t: "Chilli activates sensory nerves and parasympathetic reflexes that drive watery drip", ok: true, why: "The chapter's TRPV1 and parasympathetic mechanism.", ref: "Nonallergic rhinitis chapter" },
          { t: "Food allergy", ok: false, harm: 15, pit: "wrong", why: "It's a nerve reflex, not allergy." },
          { t: "Infection from the food", ok: false, harm: 10, why: "It's a nerve reflex, not infection." },
          { t: "A tumour", ok: false, harm: 10, why: "Bilateral reflex rhinorrhoea." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "drugs",
        teach: "Avoid triggers, humidify, saline irrigation; rhinorrhoea-predominant: ipratropium nasal; congestion/mixed: fluticasone and/or azelastine (combination better); not montelukast.",
        options: [
          { t: "Ipratropium nasal spray for the drip", ok: true, why: "Listed for rhinorrhoea-predominant NAR.", ref: "Nonallergic rhinitis chapter [1]" },
          { t: "Saline irrigation; humidify; avoid smoke where possible", ok: true, why: "Listed trigger and nasal care.", ref: "Nonallergic rhinitis chapter [1]" },
          { t: "Fluticasone ± azelastine for congestion", ok: true, why: "The combination works better for congestion.", ref: "Nonallergic rhinitis chapter [2]" },
          { t: "Continue montelukast", ok: false, harm: 15, pit: "wrong", why: "The chapter says not montelukast." }
        ] },
      { type: "choose", tag: "Decongestant", q: "She asks for oxymetazoline for daily use.", sec: "manage",
        teach: "Oxymetazoline max 3 days; OTC sprays widely overused; rhinitis medicamentosa.",
        options: [
          { t: "Only up to 3 days — longer causes rebound", ok: true, why: "The chapter's decongestant limit.", ref: "Nonallergic rhinitis chapter [1]" },
          { t: "Daily long term is fine", ok: false, harm: 20, pit: "decong", why: "Causes rhinitis medicamentosa." },
          { t: "Twice the dose for better effect", ok: false, harm: 20, pit: "decong", why: "A higher dose worsens rebound." },
          { t: "Oral decongestant forever", ok: false, harm: 15, pit: "decong", why: "This is not a listed treatment." }
        ] },
      { type: "choose", tag: "Pregnancy", q: "Her pregnant daughter's blocked nose at 32 weeks?", sec: "populations",
        teach: "Rhinitis of pregnancy in 20–30%, mostly third trimester. Avoid triggers, saline. STANDARD (not in chapter): usually resolves after delivery.",
        options: [
          { t: "Rhinitis of pregnancy — saline and reassurance; avoid long decongestant use", ok: true, why: "Common in the third trimester.", ref: "Nonallergic rhinitis chapter [2]" },
          { t: "Oxymetazoline for the rest of pregnancy", ok: false, harm: 20, pit: "decong", why: "Causes rebound congestion." },
          { t: "Surgery during pregnancy", ok: false, harm: 20, why: "Surgery is not indicated in pregnancy." },
          { t: "Montelukast", ok: false, harm: 15, pit: "wrong", why: "Montelukast is not recommended for NAR." }
        ] }
    ],
    debrief: `<ul><li>NAR: watery drip, congestion; triggers cold air, smoke, smells, <b>spicy food (gustatory)</b>; little itch; allergy tests negative.</li>
      <li>Vasomotor commonest; pregnancy rhinitis 20–30% (third trimester).</li>
      <li><b>Ipratropium</b> for drip; fluticasone ± azelastine for congestion; saline; <b>not montelukast</b>.</li>
      <li>Decongestants max 3 days.</li></ul>`
  });

  /* ===================== 5. Tongue-tie ===================== */
  add({
    id: "tonguetie-newborn-sore-nipples-frenotomy", chapter: "ankyloglossia", chapterTitle: "Tongue-Tie (Ankyloglossia)",
    title: "Sore nipples and a clicking baby", teaser: "A 10-day-old boy is feeding for an hour at a time with clicking sounds and has not regained his birth weight. His mother's nipples are cracked and flattened after feeds. The tongue tip looks heart-shaped when he cries. A relative wants the frenulum cut 'to prevent speech problems'.", specialty: "Neonatology / Breastfeeding", hue: 330, level: 3, diff: 5, band: 6,
    badge: "Latch First", diagnosis: "Symptomatic anterior tongue-tie",
    patient: "Baby, 10 days", setting: "Postnatal clinic, regional referral hospital",
    vitals: { Weight: "below birth weight", Tongue: "heart-shaped tip", Palate: "intact", Tone: "normal" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Poor feeding causes weight faltering and early weaning." },
    objectives: [
      { t: "Assess", stages: [3, 4] },
      { t: "Support then treat", stages: [5, 6] },
      { t: "When not to cut", stages: [7] }
    ],
    pitfalls: [
      { id: "cut", t: "Cutting without indication." },
      { id: "miss", t: "Missing another cause." }
    ],
    intro: "<p>Long clicking feeds, <b>not regained birth weight</b>, cracked nipples, <b>heart-shaped tongue tip</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Feeding pattern, latch, weight, nipple pain, nasal regurgitation", a: "<b>Hour-long feeds, slips off, clicks; below birth weight at day 10; mother has cracked flattened nipples; no milk from the nose.</b>", k: "key", min: 1, why: "Baby: poor latch, clicking, long feeds, poor weight; mother: nipple pain. Nasal regurgitation → cleft.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Tongue lift and extension, frenulum, palate, tone, observe feed", a: "<b>Heart-shaped tip on lifting; tip can't pass the lower gum; frenulum attached near tip; palate intact on palpation; normal tone; observed feed shows shallow latch.</b>", k: "key", min: 1, why: "Heart-shaped tip, short free tongue; palpate palate; observe a feed.", sec: "invest" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Observe a breastfeed (LATCH/IBFAT); Hazelbaker score", tier: 1, tat: 30, a: "<b>Low LATCH score; Hazelbaker function score low.</b>", k: "key", why: "Observe a feed with LATCH or IBFAT; Hazelbaker function and appearance.", sec: "invest" }
      ] },
      { type: "choose", tag: "Significance", q: "Is the tie causing the problem?", sec: "glance",
        teach: "Tongue-tie 4–11% of newborns, boys 3:1; most (~80%) breastfeed effectively. Treat if breastfeeding difficulty — painful nipples, poor latch, clicking, poor weight gain — after lactation support.",
        options: [
          { t: "Likely — symptomatic tie with feeding difficulty and maternal nipple pain", ok: true, why: "Feeding problems with a restrictive tie.", ref: "Tongue-tie chapter [1]" },
          { t: "All tongue-ties cause feeding problems", ok: false, harm: 10, why: "About 80% breastfeed effectively." },
          { t: "Cleft palate", ok: false, harm: 10, pit: "miss", why: "Palate is intact; no nasal regurgitation." },
          { t: "Hypotonia", ok: false, harm: 10, pit: "miss", why: "The baby's tone is normal." }
        ] },
      { type: "choose", tag: "Mechanism", q: "Why does a tight frenulum hurt the mother?", sec: "patho",
        teach: "The tongue must extend over the lower gum, cup the nipple and make front-to-back waves to transfer milk. A tight frenulum limits lift, extension and lateral movement → the gum compresses the nipple → pain, cracks, poor transfer.",
        options: [
          { t: "The tongue can't extend over the gum and cup the nipple, so the gum compresses it", ok: true, why: "The chapter's breastfeeding mechanism.", ref: "Tongue-tie chapter [1]" },
          { t: "The baby has a mouth infection", ok: false, harm: 10, why: "There is no infection; it's a mechanical problem." },
          { t: "Her milk supply is the only cause", ok: false, harm: 10, pit: "miss", why: "The tie restricts tongue movement and transfer." },
          { t: "Tongue-tie causes the baby to bite deliberately", ok: false, harm: 10, why: "It is restricted movement, not biting." }
        ] },
      { type: "choose", tag: "First", q: "First step?", sec: "manage",
        teach: "Feeding problem: lactation support first — positioning and attachment. Persistent difficulty with tie: frenotomy.",
        options: [
          { t: "Lactation support — positioning and attachment — first", ok: true, why: "Lactation support comes before frenotomy.", ref: "Tongue-tie chapter [1]" },
          { t: "Formula only and stop breastfeeding", ok: false, harm: 20, why: "Support breastfeeding first." },
          { t: "Frenectomy under general anaesthesia", ok: false, harm: 20, pit: "cut", why: "Simple frenotomy suits newborns, after support." },
          { t: "Nothing", ok: false, harm: 15, why: "Weight faltering needs action." }
        ] },
      { type: "choose", tag: "Frenotomy", multi: true, q: "Still struggling after support — frenotomy steps (select all).", sec: "drugs",
        teach: "Stabilise tongue, cut from free margin with sterile scissors, avoid submandibular ducts, gauze pressure, no suture, breastfeed straight after. Newborns usually without anaesthetic; topical anaesthetic effectiveness questioned.",
        options: [
          { t: "Cut from the free margin with sterile scissors, avoiding the submandibular ducts", ok: true, why: "This is the chapter's technique.", ref: "Tongue-tie chapter [1]" },
          { t: "Gauze pressure, no suture, breastfeed straight after", ok: true, why: "This is the listed aftercare.", ref: "Tongue-tie chapter [1]" },
          { t: "Usually no anaesthetic in a newborn", ok: true, why: "Newborn frenotomy is done without anaesthetic.", ref: "Tongue-tie chapter [1]" },
          { t: "Suture the wound with nylon", ok: false, harm: 15, pit: "cut", why: "No suture is needed after frenotomy." }
        ] },
      { type: "choose", tag: "Prevent", q: "The relative's request to cut it to prevent speech problems?", sec: "populations",
        teach: "Not for preventive snipping of an asymptomatic tie; delayed speech or stuttering. No feeding problem: reassure, no surgery.",
        options: [
          { t: "Frenotomy is for feeding difficulty, not to prevent speech problems", ok: true, why: "The chapter rejects preventive snipping.", ref: "Tongue-tie chapter [1]" },
          { t: "Cut every tongue-tie at birth", ok: false, harm: 20, pit: "cut", why: "The chapter advises no preventive snipping." },
          { t: "Cut for stuttering later", ok: false, harm: 15, pit: "cut", why: "Not indicated for stuttering." },
          { t: "Cut at home with a razor", ok: false, harm: 30, pit: "cut", why: "A razor at home is unsafe and unsterile." }
        ] }
    ],
    debrief: `<ul><li>Tongue-tie 4–11% of newborns (boys 3:1); <b>~80% feed well without surgery</b>.</li>
      <li>Heart-shaped tip, tip can't pass the gum; palpate for posterior tie and cleft.</li>
      <li><b>Lactation support first</b>; frenotomy if difficulty persists — sterile scissors, avoid ducts, no suture, feed straight after.</li>
      <li>No preventive snipping; not for speech delay or stuttering.</li></ul>`
  });
})();
