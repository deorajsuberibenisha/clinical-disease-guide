/* Clinical Quest cases, set 290 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — infection prevention
   and stewardship. A medical ward where every admission gets ceftriaxone (AWaRe, ≥60% Access, 48–72 h review, stop
   dates), a cluster of caesarean wound infections (cefazolin at induction, clippers on the day, chlorhexidine-alcohol,
   single dose, drain pus), cannula phlebitis (VIP score every shift, remove at ≥2 and when unused, transparent
   dressing), catheters 'for incontinence' (daily review, remove early, no dipsticks or washouts, cloudy urine is not
   CAUTI) and unreported needlesticks (no-blame reporting, TLD within 72 h without waiting, HBIG 0.06 mL/kg, no
   recapping). Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Stewardship ===================== */
  add({
    id: "hod-ceftriaxone-every-admission-aware-60", chapter: "amr-stewardship", chapterTitle: "Antimicrobial Resistance and Antibiotic Stewardship (AWaRe)",
    title: "Ceftriaxone for everyone", teaser: "You take over as head of medicine. A point-prevalence audit shows 70% of inpatients are on antibiotics, mostly ceftriaxone started on admission and never reviewed. Few have cultures. The pharmacy says the ceftriaxone budget is gone by October, and linezolid was used last month for a simple pneumonia.", specialty: "Infectious diseases / Leadership", hue: 90, level: 3, diff: 5, band: 7,
    badge: "Sixty Percent Access", diagnosis: "Antibiotic overuse: Watch-group dominance without review",
    patient: "A 60-bed medical department", setting: "Referral hospital",
    vitals: { "On antibiotics": "70%", "Access share": "35%", Cultures: "12% of starts", "Stop dates": "rare" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Every week of unchecked Watch and Reserve use breeds resistance and empties the budget." },
    objectives: [
      { t: "Understand AWaRe and the target", stages: [3, 4] },
      { t: "Change prescribing", stages: [5, 6] },
      { t: "Sustain it", stages: [7] }
    ],
    pitfalls: [
      { id: "watch", t: "Leaving Watch or Reserve use unchecked." },
      { id: "stopall", t: "Unsafe blanket bans that harm sick patients." }
    ],
    intro: "<p><b>Ceftriaxone on every admission, few cultures, no review.</b> You lead the fix.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Read 20 drug charts", a: "<b>15 on ceftriaxone, mostly for fever with cough or viral-looking illness; 2 with a documented indication; none with a stop date.</b>", k: "key", min: 1, why: "Indication and stop dates show whether antibiotics are being reviewed.", sec: "presentation" },
        { t: "Ask the pharmacy about Reserve drugs", a: "<b>Linezolid issued for community pneumonia; the NEML limits it to MDR-TB.</b>", k: "key", min: 1, why: "Reserve drugs need restriction and approval.", sec: "glance" }
      ] },
      { type: "exam", q: "Ward round.", hint: "Each step takes about 1 minute.", items: [
        { t: "Check five patients on day 4 of IV ceftriaxone", a: "<b>Three afebrile and eating, still on IV; one with a negative urine culture; one improving pneumonia.</b>", k: "key", min: 1, why: "Many patients could switch to oral, narrow, or stop at 48–72 hours.", sec: "presentation" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Antibiotic use by AWaRe group", tier: 1, tat: 60, a: "<b>Access 35%, Watch 63%, Reserve 2%.</b>", k: "key", why: "Tracking use by AWaRe group is the hospital stewardship measure.", sec: "manage" }
      ] },
      { type: "choose", tag: "AWaRe", q: "What does the AWaRe split mean?", sec: "overview",
        teach: "Access: narrow spectrum, lower resistance potential, first choice. Watch: broader, higher resistance potential, stewardship priority. Reserve: last resort for MDR. Groups reflect resistance impact, not strength — Access drugs are not weaker. Target: ≥60% of use Access (WHO GPW13).",
        options: [
          { t: "Only 35% Access against a target of at least 60% — Watch drugs are being overused", ok: true, why: "The WHO target is at least 60% Access; Watch overuse drives resistance.", ref: "WHO AWaRe 2023" },
          { t: "Watch drugs are stronger, so 63% Watch is good care", ok: false, harm: 15, pit: "watch", why: "AWaRe reflects resistance impact, not strength; Access drugs are not weaker." },
          { t: "The target is 100% Reserve for severe illness", ok: false, harm: 20, pit: "watch", why: "Reserve drugs are only for proven or suspected multidrug resistance." },
          { t: "AWaRe is only for primary care", ok: false, harm: 10, why: "Hospitals track and target AWaRe use too." }
        ] },
      { type: "choose", tag: "Reserve", q: "What about linezolid?", sec: "manage",
        teach: "Restrict Reserve drugs (approval needed); audit Watch use. The NEML limits linezolid to MDR-TB.",
        options: [
          { t: "Restrict linezolid to MDR-TB per the NEML, with approval needed for any Reserve drug", ok: true, why: "Restriction protects last-resort drugs for patients who truly need them.", ref: "WHO AWaRe; NEML 2025" },
          { t: "Allow any doctor to use linezolid for pneumonia", ok: false, harm: 20, pit: "watch", why: "Unrestricted Reserve use breeds resistance to last-line drugs." },
          { t: "Ban linezolid completely, even for MDR-TB", ok: false, harm: 20, pit: "stopall", why: "MDR-TB patients need it; restriction, not a ban." },
          { t: "Switch all pneumonias to colistin", ok: false, harm: 25, pit: "watch", why: "Colistin is a Reserve drug for MDR infections only." }
        ] },
      { type: "choose", tag: "Prescribing", multi: true, q: "New ward rules — select all.", sec: "presentation",
        teach: "Is this bacterial? Cultures before starting when possible; choose an Access antibiotic unless guidelines say otherwise; right dose and shortest duration with a stop date; review at 48–72 h: switch IV to oral, narrow to culture, or stop.",
        options: [
          { t: "Document an indication and a stop date for every antibiotic", ok: true, why: "Without a stop date, courses run on.", ref: "Merck 2026; amr-stewardship chapter" },
          { t: "Review every antibiotic at 48–72 hours: IV to oral, narrow, or stop", ok: true, why: "The review catches unneeded or over-broad treatment.", ref: "amr-stewardship chapter" },
          { t: "Cultures before antibiotics in serious infections", ok: true, why: "Cultures let you narrow treatment later.", ref: "Merck 2026" },
          { t: "No antibiotics for anyone until a culture is positive", ok: false, harm: 20, pit: "stopall", why: "Septic patients need empiric treatment at once, reviewed later." }
        ] },
      { type: "choose", tag: "First choice", q: "A man with community pneumonia, not septic. Which choice fits the policy?", sec: "drugs",
        teach: "Access first: amoxicillin, co-amoxiclav, cefalexin, cloxacillin, doxycycline, metronidazole, gentamicin, nitrofurantoin, co-trimoxazole. Ceftriaxone, cefixime, ciprofloxacin, azithromycin, meropenem, vancomycin are Watch.",
        options: [
          { t: "An Access antibiotic such as amoxicillin, per the pneumonia guideline", ok: true, why: "Access drugs are first choice for common infections.", ref: "WHO AWaRe antibiotic book 2022" },
          { t: "Meropenem to be safe", ok: false, harm: 20, pit: "watch", why: "Meropenem is a Watch drug kept for resistant infections." },
          { t: "Ceftriaxone plus azithromycin plus vancomycin", ok: false, harm: 20, pit: "watch", why: "Triple Watch cover for a non-septic pneumonia is overuse." },
          { t: "No antibiotic — pneumonia is viral", ok: false, harm: 15, pit: "stopall", why: "Bacterial pneumonia needs an antibiotic." }
        ] },
      { type: "choose", tag: "Sustain", q: "How do you keep the change going?", sec: "followup",
        teach: "Track use by AWaRe group; feed culture results back to the ward; update local guidance every 2 years with the WHO classification. Infection prevention reduces the need for antibiotics.",
        options: [
          { t: "Monthly AWaRe data to the department, feedback of culture results, and a local guideline updated every 2 years", ok: true, why: "Regular feedback sustains change; guidance stays current.", ref: "WHO AWaRe 2023" },
          { t: "One audit is enough; never repeat it", ok: false, harm: 10, why: "Without repeated measurement, practice drifts back." },
          { t: "Punish doctors who prescribe Watch drugs", ok: false, harm: 10, pit: "stopall", why: "Blame discourages honest prescribing; feedback and review work better." },
          { t: "Leave it to the pharmacy alone", ok: false, harm: 10, why: "Stewardship needs clinicians, pharmacy and leadership together." }
        ] }
    ],
    debrief: `<ul><li>AWaRe: <b>Access</b> first (amoxicillin, co-amoxiclav, cefalexin, cloxacillin, doxycycline…), <b>Watch</b> carefully (ceftriaxone, ciprofloxacin, azithromycin, meropenem), <b>Reserve</b> for MDR (linezolid, colistin).</li>
      <li>Target <b>≥60% Access</b>; groups reflect resistance impact, not strength.</li>
      <li>Indication + stop date; cultures first; <b>48–72 h review</b>: IV→oral, narrow, stop.</li>
      <li>Restrict Reserve (NEML: linezolid for MDR-TB); feed back data; update guidance every 2 years.</li></ul>`
  });

  /* ===================== 2. SSI cluster ===================== */
  add({
    id: "hod-caesarean-ssi-cluster-induction-clippers", chapter: "surgical-site-infection", chapterTitle: "Surgical site infection (wound infection after surgery)",
    title: "Nine infected caesarean wounds this month", teaser: "As head of obstetrics you see nine caesarean wound infections in one month, three with pus. The audit shows prophylactic antibiotics given after the baby is out, razors used the night before, and every woman kept on 'antibiotics to prevent infection' for 7 days.", specialty: "Obstetrics / Surgery / Leadership", hue: 330, level: 3, diff: 5, band: 7,
    badge: "Antibiotic at Induction", diagnosis: "Cluster of caesarean surgical site infections with poor prevention practice",
    patient: "An obstetric unit", setting: "Regional referral hospital",
    vitals: { SSIs: "9 this month", Pus: "3 wounds", Timing: "after incision", "Post-op courses": "7 days" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Every week of the old practice means more infected wounds and resistant organisms." },
    objectives: [
      { t: "Treat the infected wounds", stages: [3] },
      { t: "Fix prophylaxis", stages: [4, 5] },
      { t: "Fix skin and wound care", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "late", t: "Prophylaxis at the wrong time or too long." },
      { id: "nodrain", t: "Antibiotics without draining pus." }
    ],
    intro: "<p><b>A cluster of caesarean wound infections</b> with late prophylaxis, razors and long post-op courses.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Audit 20 caesarean records", a: "<b>Prophylaxis given at cord clamping or later in 18; razor shave the night before in 15; post-op antibiotics 5–7 days in 20; staples in 12.</b>", k: "key", min: 1, why: "Timing, hair removal, closure and duration are the key prevention points.", sec: "conflicts" },
        { t: "Theatre temperature and long operations", a: "<b>Theatre cold; two caesareans over 2 hours without a repeat dose.</b>", k: "key", min: 1, why: "Normothermia and repeat doses for long operations reduce infection.", sec: "manage" }
      ] },
      { type: "exam", q: "See the infected women.", hint: "Each step takes about 1 minute.", items: [
        { t: "Wounds on the postnatal ward", a: "<b>Three red wounds with pus pointing; six with mild redness only.</b>", k: "key", min: 1, why: "Pus needs drainage; cellulitis needs antibiotics.", sec: "flows" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Pus culture before antibiotics", tier: 2, tat: 60, a: "<b>Staphylococcus aureus in two, mixed organisms in one.</b>", k: "key", why: "Culture before antibiotics guides treatment.", sec: "invest" },
        { t: "Blood glucose of the affected women", tier: 1, tat: 0, a: "<b>One with gestational diabetes, glucose poorly controlled.</b>", k: "key", why: "Poor glucose control raises infection risk.", sec: "populations" }
      ] },
      { type: "choose", tag: "Treat", q: "Treatment of the three wounds with pus?", sec: "scenarios",
        teach: "Day 5 caesarean wound red with pus: open, drain, swab, antibiotics. After gynae surgery: co-amoxiclav or ceftriaxone + metronidazole; superficial skin organisms: cloxacillin or cefalexin. Antibiotics without drainage fail.",
        options: [
          { t: "Open and drain, swab, and give antibiotics covering likely organisms", ok: true, why: "Pus must be drained; antibiotics alone fail.", ref: "NICE NG125" },
          { t: "Antibiotics only, keep the wounds closed", ok: false, harm: 20, pit: "nodrain", why: "Closed pus does not respond to antibiotics." },
          { t: "Add a second week of the same antibiotics to every woman", ok: false, harm: 15, pit: "late", why: "Long courses for all do not treat pus and drive resistance." },
          { t: "Apply turmeric paste and wait", ok: false, harm: 15, pit: "nodrain", why: "Traditional pastes do not drain pus." }
        ] },
      { type: "choose", tag: "Timing", q: "When should prophylaxis be given?", sec: "glance",
        teach: "Prophylaxis for clean-contaminated surgery (caesarean): single IV dose at induction, repeat if long. Prophylaxis after incision is too late. Cefazolin 2 g IV at induction (local choice).",
        options: [
          { t: "A single IV dose (e.g. cefazolin 2 g) at induction of anaesthesia, before the incision", ok: true, why: "Antibiotic must be in the tissues before the skin is cut.", ref: "NICE NG125" },
          { t: "After the baby is delivered", ok: false, harm: 15, pit: "late", why: "Giving it after incision is too late for best protection." },
          { t: "On the ward the day after surgery", ok: false, harm: 20, pit: "late", why: "That is far too late to prevent infection." },
          { t: "Cefazolin 20 g at induction", ok: false, harm: 25, why: "That is a tenfold overdose." }
        ] },
      { type: "choose", tag: "Duration", q: "How long should prophylaxis continue?", sec: "conflicts",
        teach: "Post-op antibiotics: common local practice 5–7 days; NICE single dose unless infected. Repeat the dose for long operations (e.g. a 4-hour laparotomy).",
        options: [
          { t: "Single dose, repeated only if the operation is long; no routine post-op course", ok: true, why: "A single dose is enough; long courses add resistance without benefit.", ref: "NICE NG125" },
          { t: "7 days for every caesarean", ok: false, harm: 15, pit: "late", why: "This is the local habit that drives resistance without reducing SSI." },
          { t: "No prophylaxis for caesarean", ok: false, harm: 20, pit: "late", why: "Caesarean is clean-contaminated surgery and needs prophylaxis." },
          { t: "Prophylaxis until the stitches are removed", ok: false, harm: 15, pit: "late", why: "Prolonged prophylaxis is not indicated." }
        ] },
      { type: "choose", tag: "Skin", multi: true, q: "Theatre and skin practice — select all.", sec: "manage",
        teach: "Shower with soap; no routine hair removal — clippers on the day, no razors; alcoholic chlorhexidine skin prep; normothermia; sutures rather than staples for caesarean; chlorhexidine burns preterm babies.",
        options: [
          { t: "No razors: clippers on the day of surgery only if hair must be removed", ok: true, why: "Razors cause micro-cuts that become infected.", ref: "NICE NG125" },
          { t: "Alcoholic chlorhexidine skin preparation", ok: true, why: "This is the recommended skin antiseptic.", ref: "NICE NG125" },
          { t: "Keep the woman warm (normothermia) and use sutures rather than staples for the skin", ok: true, why: "Both reduce wound infection after caesarean.", ref: "NICE NG125" },
          { t: "Shave the abdomen with a razor the night before", ok: false, harm: 15, pit: "late", why: "Razor shaving the night before raises infection risk." }
        ] },
      { type: "choose", tag: "Wound care", q: "Post-op wound care instructions?", sec: "manage",
        teach: "Aseptic dressing changes; saline for the first 48 h; shower after 48 h; teach wound signs and who to contact; glucose control in diabetes.",
        options: [
          { t: "Aseptic dressing; shower after 48 hours; teach women the signs of infection and whom to call; control glucose in diabetes", ok: true, why: "These steps catch problems early and keep wounds clean.", ref: "NICE NG125" },
          { t: "Keep the wound dry for 3 weeks with no washing", ok: false, harm: 10, why: "Showering after 48 hours is safe and recommended." },
          { t: "Daily antiseptic soaking of the wound", ok: false, harm: 10, why: "Routine soaking is not needed and delays healing." },
          { t: "No advice — they will come back if worried", ok: false, harm: 10, why: "Teaching warning signs is part of SSI prevention." }
        ] }
    ],
    debrief: `<ul><li>Caesarean = clean-contaminated: <b>single IV dose at induction</b> (e.g. cefazolin 2 g), repeat for long ops; <b>no 5–7-day courses</b>.</li>
      <li><b>No razors</b> — clippers on the day; alcoholic chlorhexidine; normothermia; sutures over staples.</li>
      <li>Infected wound: <b>open, drain, culture</b>, then antibiotics covering likely organisms.</li>
      <li>Shower after 48 h; teach wound signs; glucose control.</li></ul>`
  });

  /* ===================== 3. Phlebitis ===================== */
  add({
    id: "hod-phlebitis-vip-every-shift-just-in-case", chapter: "iv-cannula-phlebitis", chapterTitle: "IV cannula care and phlebitis",
    title: "Cannulas left in 'just in case'", teaser: "The infection-control nurse reports 14 cases of cannula phlebitis on the medical ward this month and one patient with fever and pus at an old cannula site. Many patients have cannulas that have not been used for days, covered with gauze and tape.", specialty: "Nursing / Infection control / Leadership", hue: 160, level: 3, diff: 5, band: 7,
    badge: "Score It Every Shift", diagnosis: "Ward cannula phlebitis problem (unused cannulas, no VIP checks)",
    patient: "A 40-bed medical ward", setting: "District hospital",
    vitals: { Phlebitis: "14 this month", Infected: "1 with fever and pus", Unused: "many", Dressing: "gauze" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each day with unused cannulas and no checks adds phlebitis and bloodstream infection risk." },
    objectives: [
      { t: "Treat the infected site", stages: [3] },
      { t: "Introduce the VIP check", stages: [4, 5] },
      { t: "Insertion and dressing standards", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "keep", t: "Keeping unused or inflamed cannulas." },
      { id: "dress", t: "Dressings or preparation that hide or allow infection." }
    ],
    intro: "<p><b>A phlebitis cluster</b> with unused cannulas and no daily checks.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Check 20 cannulas: in use? days in? last inspection?", a: "<b>8 not used for 48 h or more; none with a documented inspection; several sited 5–6 days ago.</b>", k: "key", min: 1, why: "Unused, uninspected cannulas are the main risk.", sec: "pearls" }
      ] },
      { type: "exam", q: "Look at the sites.", hint: "Each step takes about 1 minute.", items: [
        { t: "Inspect the patient with fever", a: "<b>Old cannula site on the forearm: red, swollen, tender cord with pus; temp 38.6 °C.</b>", k: "key", min: 1, why: "Pus and fever at a cannula site mean infected thrombophlebitis.", sec: "presentation" },
        { t: "Inspect other sites", a: "<b>Six sites with pain and redness along the vein.</b>", k: "key", min: 1, why: "Pain and redness score 2 or more on VIP.", sec: "overview" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Site swab and blood cultures in the febrile patient", tier: 2, tat: 60, a: "<b>Staphylococcus aureus.</b>", k: "key", why: "Tip and site culture and blood cultures if febrile.", sec: "invest" }
      ] },
      { type: "choose", tag: "Infected site", q: "Treatment for the febrile patient?", sec: "scenarios",
        teach: "Fever, pus at an old cannula: cultures, cloxacillin. Inspect the old site 48 h after removal.",
        options: [
          { t: "Remove any remaining line, culture, start cloxacillin and watch the site", ok: true, why: "Infected thrombophlebitis needs the source out and anti-staphylococcal treatment.", ref: "iv-cannula-phlebitis chapter" },
          { t: "Warm compress only", ok: false, harm: 15, why: "Warm compresses are for chemical phlebitis, not pus with fever." },
          { t: "Site a new cannula in the same vein", ok: false, harm: 15, pit: "keep", why: "Use a different vein away from the infected site." },
          { t: "Ignore it — the cannula is already out", ok: false, harm: 20, why: "Staphylococcal bacteraemia can follow and needs treatment." }
        ] },
      { type: "choose", tag: "VIP", q: "What does a VIP score of 2 mean?", sec: "glance",
        teach: "VIP: 0 healthy; 1 possible — observe; 2 early phlebitis — remove and resite; 3 medium; 4 advanced/thrombophlebitis; 5 with fever. VIP ≥2 → remove; 3–5 → treat phlebitis or thrombophlebitis.",
        options: [
          { t: "Early phlebitis — remove the cannula and resite elsewhere", ok: true, why: "Removing at score 2 stops progression.", ref: "VIP score (Jackson 1998)" },
          { t: "Observe until the score reaches 5", ok: false, harm: 20, pit: "keep", why: "Waiting lets phlebitis progress to infection." },
          { t: "Flush it harder to keep it working", ok: false, harm: 15, pit: "keep", why: "An inflamed cannula should come out." },
          { t: "A score of 2 means healthy", ok: false, harm: 15, why: "0 is healthy; 2 means phlebitis." }
        ] },
      { type: "choose", tag: "Policy", multi: true, q: "New ward routine — select all.", sec: "glance",
        teach: "VIP every shift; ≥2 remove; not used — remove; introduce a daily VIP check on the nursing chart. Routine vs clinically indicated replacement give similar phlebitis rates (Cochrane) — follow local policy and inspect daily.",
        options: [
          { t: "Score every cannula on the VIP scale every shift on the nursing chart", ok: true, why: "Regular scoring catches phlebitis early.", ref: "VIP; iv-cannula-phlebitis chapter" },
          { t: "Remove any cannula that is not being used", ok: true, why: "Unused cannulas add infection risk without benefit.", ref: "iv-cannula-phlebitis chapter (pearls)" },
          { t: "Remove at VIP 2 or more", ok: true, why: "Prompt removal limits harm.", ref: "VIP" },
          { t: "Keep every cannula 'just in case' until discharge", ok: false, harm: 15, pit: "keep", why: "This is exactly what caused the problem." }
        ] },
      { type: "choose", tag: "Insertion", q: "Insertion and dressing standard?", sec: "glance",
        teach: "Insert with chlorhexidine 2% in 70% alcohol and a transparent dressing. Gauze dressings hide the site.",
        options: [
          { t: "Chlorhexidine 2% in 70% alcohol skin prep and a transparent dressing", ok: true, why: "This antiseptic and a see-through dressing reduce infection and allow inspection.", ref: "NICE CG139" },
          { t: "Spirit swab and gauze with tape", ok: false, harm: 15, pit: "dress", why: "Gauze hides the site so phlebitis is missed." },
          { t: "No skin preparation if hands are clean", ok: false, harm: 15, pit: "dress", why: "Skin antisepsis is required before insertion." },
          { t: "Povidone-iodine and leave the old dressing for a week", ok: false, harm: 10, pit: "dress", why: "Dressings must allow daily inspection." }
        ] },
      { type: "choose", tag: "Irritants", q: "Which infusions need extra care?", sec: "drugs",
        teach: "Potassium, calcium, vancomycin, erythromycin, amiodarone, hypertonic glucose — dilute, use a large vein. Inspect hourly with infusions.",
        options: [
          { t: "Potassium, calcium, vancomycin, erythromycin, amiodarone and hypertonic glucose — dilute and use a large vein", ok: true, why: "These irritants cause chemical phlebitis.", ref: "iv-cannula-phlebitis chapter" },
          { t: "Normal saline is the most irritant", ok: false, harm: 10, why: "Saline is not an irritant infusion." },
          { t: "Give concentrated potassium through the smallest hand vein", ok: false, harm: 20, why: "Concentrated potassium needs dilution and a large vein." },
          { t: "Irritant drugs need no special care", ok: false, harm: 10, why: "They cause phlebitis unless diluted and given into a large vein." }
        ] }
    ],
    debrief: `<ul><li><b>VIP score every shift</b>: 0 healthy, 1 observe, <b>≥2 remove and resite</b>, 3–5 treat phlebitis; 5 = fever.</li>
      <li><b>Remove unused cannulas</b>; transparent dressing; chlorhexidine 2% in 70% alcohol.</li>
      <li>Fever and pus at a site: cultures, cloxacillin.</li>
      <li>Irritants (K, Ca, vancomycin, erythromycin, amiodarone, hypertonic glucose): dilute, large vein.</li></ul>`
  });

  /* ===================== 4. Catheters ===================== */
  add({
    id: "hod-catheters-incontinence-cloudy-dipstick", chapter: "urinary-catheter-care", chapterTitle: "Urinary catheter care and catheter-associated UTI",
    title: "A catheter for every incontinent patient", teaser: "On the medical ward, 11 of 30 patients have urinary catheters. Several were put in 'for incontinence' or 'for convenience' and have stayed for weeks. Junior doctors send dipsticks on cloudy catheter urine and start antibiotics. Nurses do weekly bladder washouts.", specialty: "Medicine / Nursing / Leadership", hue: 50, level: 3, diff: 5, band: 7,
    badge: "Is the Catheter Still Needed?", diagnosis: "Catheter overuse and inappropriate CAUTI treatment",
    patient: "A medical ward", setting: "District hospital",
    vitals: { Catheters: "11 of 30", "Started for incontinence": "5", Washouts: "weekly", "Antibiotics for cloudy urine": "common" }, start: 55, target: 12,
    decay: { grace: 9, every: 5, drop: 4, why: "Every catheter-day adds infection risk; needless antibiotics breed resistance." },
    objectives: [
      { t: "Remove unneeded catheters", stages: [3, 4] },
      { t: "Stop false CAUTI treatment", stages: [5] },
      { t: "Care standards and true CAUTI", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "keep", t: "Keeping catheters without a reason." },
      { id: "treat", t: "Treating cloudy urine or a positive dipstick in a well patient." }
    ],
    intro: "<p><b>Too many catheters, dipsticks on catheter urine and routine washouts.</b></p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Indication for each catheter", a: "<b>3 retention, 2 critical-illness output monitoring, 5 incontinence, 1 'convenience'.</b>", k: "key", min: 1, why: "Incontinence and convenience are not valid reasons for an indwelling catheter.", sec: "overview" },
        { t: "Why were antibiotics started this week?", a: "<b>4 for cloudy urine or a positive dipstick in afebrile, well patients.</b>", k: "key", min: 1, why: "Dipsticks in catheterised patients are always positive.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward round.", hint: "Each step takes about 1 minute.", items: [
        { t: "Check the drainage systems", a: "<b>Two bags on the bed above bladder level; one system disconnected for a sample.</b>", k: "key", min: 1, why: "A closed system with the bag below the bladder prevents infection.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Temperature and symptom check for patients on antibiotics", tier: 1, tat: 0, a: "<b>All four afebrile with no loin pain, rigors or confusion.</b>", k: "key", why: "CAUTI needs symptoms such as fever, rigors, loin pain or confusion.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Need", q: "What do you do with the five incontinence catheters?", sec: "scenarios",
        teach: "Use indwelling catheters only after alternatives; review the need daily; remove as soon as possible; prefer intermittent catheterisation. Catheter placed for 'incontinence' 2 weeks ago: remove.",
        options: [
          { t: "Remove them and manage incontinence by other means", ok: true, why: "Incontinence alone is not an indication; each day adds infection risk.", ref: "NICE CG139" },
          { t: "Keep them until discharge", ok: false, harm: 15, pit: "keep", why: "Unneeded catheters cause CAUTI." },
          { t: "Change them weekly to keep them clean", ok: false, harm: 10, pit: "keep", why: "The answer is removal, not routine changes." },
          { t: "Add antibiotic prophylaxis while they stay", ok: false, harm: 15, pit: "treat", why: "Routine prophylaxis is not recommended." }
        ] },
      { type: "choose", tag: "Review", q: "What daily rule do you introduce?", sec: "flows",
        teach: "Catheter: still needed? No → remove. Yes → closed system, review daily.",
        options: [
          { t: "A daily 'is the catheter still needed?' check on every round, removing when not", ok: true, why: "Daily review shortens catheter time, the main CAUTI risk.", ref: "NICE CG139" },
          { t: "Review once a month", ok: false, harm: 10, pit: "keep", why: "Monthly is far too infrequent." },
          { t: "Only the urologist can remove catheters", ok: false, harm: 10, pit: "keep", why: "Ward teams should remove unneeded catheters." },
          { t: "No review needed for short stays", ok: false, harm: 10, pit: "keep", why: "Every catheter needs daily review." }
        ] },
      { type: "choose", tag: "Cloudy urine", q: "The four well patients on antibiotics for cloudy urine?", sec: "pearls",
        teach: "Cloudy urine, well: no antibiotics. Dipstick in a catheterised patient is always positive — judge clinically. Culture from a new catheter only if symptomatic.",
        options: [
          { t: "Stop the antibiotics; no dipsticks on catheter urine; culture only if symptomatic", ok: true, why: "Colonisation without symptoms should not be treated.", ref: "NICE CG139" },
          { t: "Continue antibiotics for 14 days", ok: false, harm: 15, pit: "treat", why: "Treating colonisation causes resistance and side effects." },
          { t: "Switch them all to meropenem", ok: false, harm: 20, pit: "treat", why: "Broad-spectrum treatment of colonisation is harmful." },
          { t: "Dipstick every catheter daily", ok: false, harm: 10, pit: "treat", why: "Dipsticks are always positive with a catheter." }
        ] },
      { type: "choose", tag: "Care", multi: true, q: "Catheter care standards — select all.", sec: "manage",
        teach: "Aseptic insertion; balloon 10 mL sterile water; closed drainage, bag below the bladder; daily meatal soap and water; no washouts or routine prophylaxis.",
        options: [
          { t: "Keep the system closed, with the bag below bladder level", ok: true, why: "Breaking the system or raising the bag lets bacteria in.", ref: "NICE CG139" },
          { t: "Daily meatal hygiene with soap and water", ok: true, why: "Simple cleaning is recommended.", ref: "NICE CG139" },
          { t: "Stop routine bladder washouts", ok: true, why: "Washouts do not prevent infection.", ref: "NICE CG139" },
          { t: "Fill the balloon with 30 mL of tap water", ok: false, harm: 15, why: "The balloon takes 10 mL of sterile water." }
        ] },
      { type: "choose", tag: "True CAUTI", q: "A man with a long-term catheter has fever and rigors. What now?", sec: "manage",
        teach: "Fever, rigors, long-term catheter: change the catheter, culture from the new catheter, treat (ceftriaxone for systemic CAUTI; nitrofurantoin for lower tract, not in CKD).",
        options: [
          { t: "Change the catheter, send culture from the new one, and start ceftriaxone", ok: true, why: "A new catheter gives a true sample and removes the biofilm.", ref: "urinary-catheter-care chapter" },
          { t: "Culture from the old bag", ok: false, harm: 10, why: "Bag urine is contaminated; sample from a new catheter or port." },
          { t: "Nitrofurantoin for this systemic infection", ok: false, harm: 15, why: "Nitrofurantoin is for lower-tract infection only." },
          { t: "Paracetamol only", ok: false, harm: 20, why: "Systemic CAUTI with rigors needs antibiotics." }
        ] }
    ],
    debrief: `<ul><li>Indwelling catheter only when needed; <b>daily review, remove ASAP</b>; prefer intermittent catheterisation. Incontinence is not an indication.</li>
      <li>Closed system, <b>bag below bladder</b>, meatal soap and water; balloon 10 mL sterile water; <b>no washouts or prophylaxis</b>.</li>
      <li><b>Cloudy urine or positive dipstick in a well patient: no antibiotics.</b></li>
      <li>True CAUTI (fever, rigors): change catheter, culture from the new one, ceftriaxone.</li></ul>`
  });

  /* ===================== 5. Needlesticks ===================== */
  add({
    id: "hod-needlestick-register-tld-hbig-no-recap", chapter: "occupational-blood-exposure", chapterTitle: "Needlestick and blood exposure (post-exposure prophylaxis)",
    title: "Nobody reports needlesticks here", teaser: "A 60 kg cleaner was pricked tonight by a needle left in a bin; the source patient is HBsAg-positive. While dealing with her, you learn that staff rarely report needlesticks because 'nothing happens', several still recap needles, and many cleaners have never had hepatitis B vaccine.", specialty: "Occupational health / Leadership", hue: 0, level: 3, diff: 5, band: 7,
    badge: "Report, Wash, Start", diagnosis: "Occupational needlestick (HBsAg-positive source) and a failing sharps-safety system",
    patient: "Cleaner, 60 kg (and the hospital's staff)", setting: "District hospital",
    vitals: { Exposure: "hollow needle, tonight", Source: "HBsAg positive", "Cleaner vaccinated": "no", Reporting: "rare" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "HBIG works best within 24 h and HIV PEP within hours; unsafe habits keep injuring staff." },
    objectives: [
      { t: "Manage the cleaner", stages: [3, 4, 5] },
      { t: "Fix the reporting system", stages: [6] },
      { t: "Prevent the next injury", stages: [7] }
    ],
    pitfalls: [
      { id: "wait", t: "Waiting for results before PEP." },
      { id: "hbv", t: "Missing hepatitis B protection." },
      { id: "blame", t: "Blame that stops reporting." }
    ],
    intro: "<p><b>A cleaner's needlestick from an HBsAg-positive source</b>, in a hospital where nobody reports.</p>",
    stages: [
      { type: "history", q: "Assess the exposure.", hint: "Each step takes about 1 minute.", items: [
        { t: "Device, depth, blood, time", a: "<b>Hollow-bore needle with visible blood, deep prick, 1 hour ago.</b>", k: "key", min: 1, why: "Deep injury, visible blood and a hollow needle raise transmission risk.", sec: "overview" },
        { t: "Her vaccination, pregnancy, medicines", a: "<b>Never vaccinated for hepatitis B; not pregnant; no regular medicines.</b>", k: "key", min: 1, why: "Hepatitis B immunity decides HBIG; pregnancy does not change PEP.", sec: "presentation" },
        { t: "Source status", a: "<b>HBsAg positive; rapid HIV and anti-HCV pending with consent.</b>", k: "key", min: 1, why: "Source testing guides continuation of PEP.", sec: "invest" }
      ] },
      { type: "exam", q: "First aid check.", hint: "Each step takes about 1 minute.", items: [
        { t: "What did she do with the wound?", a: "<b>She squeezed it hard and poured spirit on it.</b>", k: "key", min: 1, why: "Wash with soap and water and let it bleed freely; don't squeeze or use bleach.", sec: "manage" }
      ] },
      { type: "tests", q: "Baseline tests.", items: [
        { t: "Her HIV, HBsAg, anti-HBs, anti-HCV, creatinine", tier: 2, tat: 60, a: "<b>All negative; anti-HBs undetectable; creatinine normal.</b>", k: "key", why: "Baseline results show she was not already infected and guide follow-up.", sec: "invest" }
      ] },
      { type: "choose", tag: "Hep B", q: "Hepatitis B protection for this unvaccinated 60 kg cleaner?", sec: "manage",
        teach: "Unvaccinated + HBsAg-positive source: HBIG 0.06 mL/kg within 24 h (up to 7 days) + start hepatitis B vaccine. 60 kg × 0.06 = 3.6 mL IM.",
        options: [
          { t: "HBIG 3.6 mL IM within 24 hours plus the first hepatitis B vaccine dose", ok: true, why: "0.06 mL/kg × 60 kg = 3.6 mL; HBIG gives immediate protection while vaccine builds immunity.", ref: "occupational-blood-exposure chapter (expert practice)" },
          { t: "Hepatitis B vaccine only, start next month", ok: false, harm: 20, pit: "hbv", why: "An unvaccinated person exposed to HBsAg-positive blood needs HBIG and vaccine now." },
          { t: "HBIG 36 mL", ok: false, harm: 20, pit: "hbv", why: "That is a tenfold overdose." },
          { t: "Nothing — hepatitis B is rarely spread by needles", ok: false, harm: 25, pit: "hbv", why: "Needlestick from an HBeAg-positive source can transmit in up to 30% of unvaccinated people." }
        ] },
      { type: "choose", tag: "HIV PEP", q: "HIV PEP while the source HIV test is pending?", sec: "manage",
        teach: "Start HIV PEP as soon as possible — do not wait for source results; TLD one tablet daily for 28 days; within 72 h (best within 2 h); stop if the source tests negative with no window-period risk.",
        options: [
          { t: "Start TLD one tablet daily now; stop if the source's HIV test is negative", ok: true, why: "Delay reduces PEP effectiveness; stopping later costs little.", ref: "Merck; US PHS 2025; National HIV guidelines" },
          { t: "Wait for the source result tomorrow", ok: false, harm: 20, pit: "wait", why: "Waiting loses the most effective hours." },
          { t: "Give PEP for 7 days only", ok: false, harm: 15, why: "HIV PEP is a 28-day course; seven days is not enough." },
          { t: "No PEP because the source is hepatitis B positive, not HIV", ok: false, harm: 15, why: "The source's HIV status is unknown; PEP starts until it is known." }
        ] },
      { type: "choose", tag: "Hep C", q: "What about hepatitis C?", sec: "manage",
        teach: "Hepatitis C: no PEP; test and follow up; treat early infection with direct-acting antivirals if it occurs. Follow-up HIV at 6 weeks and 3 months.",
        options: [
          { t: "No PEP exists; test and follow up, and treat early with antivirals if infection occurs", ok: true, why: "There is no effective hepatitis C PEP; early detection allows cure.", ref: "occupational-blood-exposure chapter" },
          { t: "Give interferon now", ok: false, harm: 15, why: "There is no hepatitis C PEP." },
          { t: "Give TLD for hepatitis C", ok: false, harm: 10, why: "TLD does not prevent hepatitis C." },
          { t: "No follow-up needed", ok: false, harm: 15, why: "Follow-up testing is needed if the source is HCV-positive." }
        ] },
      { type: "choose", tag: "Reporting", q: "How do you fix under-reporting?", sec: "pearls",
        teach: "Not reporting means no PEP and no system change — use no-blame reporting. Report every exposure to the infection-control focal person and keep a register.",
        options: [
          { t: "A no-blame reporting route to the infection-control focal person, a register, and PEP available 24 hours", ok: true, why: "Staff report when it is safe and leads to help.", ref: "occupational-blood-exposure chapter (Bhutan note)" },
          { t: "Fine staff who get needlesticks", ok: false, harm: 20, pit: "blame", why: "Blame drives injuries underground." },
          { t: "Report only exposures from HIV-positive patients", ok: false, harm: 15, why: "Every exposure needs assessment; source status is often unknown." },
          { t: "Let staff manage their own needlesticks", ok: false, harm: 15, pit: "blame", why: "Without reporting, nobody gets timely PEP." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Prevention programme — select all.", sec: "pearls",
        teach: "Recapping needles is the most common cause — sharps box at point of use. Health workers fully vaccinated against hepatitis B with a post-vaccination anti-HBs check; include students, cleaners and waste handlers.",
        options: [
          { t: "No recapping; sharps boxes at every point of use", ok: true, why: "Recapping is the commonest cause of needlesticks.", ref: "occupational-blood-exposure chapter" },
          { t: "Hepatitis B vaccination for all staff, including cleaners and students, with an anti-HBs check", ok: true, why: "Cleaners and students are often unvaccinated.", ref: "occupational-blood-exposure chapter (populations)" },
          { t: "Teach first aid: wash with soap and water, let it bleed, no squeezing or bleach", ok: true, why: "Correct first aid is the first step.", ref: "occupational-blood-exposure chapter" },
          { t: "Two-handed recapping to keep needles safe", ok: false, harm: 15, why: "Recapping causes needlesticks." }
        ] }
    ],
    debrief: `<ul><li>Wash with soap and water, let bleed, <b>no squeezing or bleach</b>; report.</li>
      <li>HIV PEP: <b>TLD daily × 28 days, start at once (≤72 h)</b>; stop if source negative.</li>
      <li>Unvaccinated + HBsAg+ source: <b>HBIG 0.06 mL/kg within 24 h</b> (60 kg → 3.6 mL) + vaccine. No HCV PEP — test and follow up.</li>
      <li>No-blame reporting and register; no recapping; sharps boxes; vaccinate all staff, check anti-HBs.</li></ul>`
  });
})();
