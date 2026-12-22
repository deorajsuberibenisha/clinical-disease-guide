/* Clinical Quest cases, set 404 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — maternity and family
   planning services (batch 2, set 4). BHUs that keep labouring women too long and augment obstructed labour, an ED
   that misses ectopics by skipping pregnancy tests, an ANC programme where women reach delivery anaemic, a GDM
   pathway with no postnatal OGTT, and a family-planning clinic that makes women wait for their next period. Every
   finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Labour referral ===================== */
  add({
    id: "hod-labour-bhu-partograph-8h-12h-no-oxytocin", chapter: "labour-preg", chapterTitle: "Prolonged & Obstructed Labour",
    title: "Obstructed on the mountain road", teaser: "Your dzongkhag had a uterine rupture and two fresh stillbirths this year. Each woman laboured for many hours at a BHU before referral; one was given oxytocin for 'slow progress' with a big baby and a moulded head; no partographs were filled; and one was referred at night in snow after an 11-hour latent phase.", specialty: "Obstetrics / Leadership", hue: 330, level: 3, diff: 5, band: 7,
    badge: "Refer at the Alert Line", diagnosis: "Late recognition and referral of prolonged and obstructed labour",
    patient: "A dzongkhag's intrapartum referral system", setting: "BHUs and district hospital",
    vitals: { "Uterine rupture": "1", Stillbirths: "2", Partographs: "none", "Oxytocin in obstruction": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each hour of unrecognised obstruction risks rupture, fistula and stillbirth." },
    objectives: [
      { t: "Monitor and refer on time", stages: [3, 4] },
      { t: "Obstruction", stages: [5, 6] },
      { t: "Augmentation rules", stages: [7] }
    ],
    pitfalls: [
      { id: "late", t: "No partograph or late referral." },
      { id: "oxy", t: "Oxytocin or fundal pressure in obstruction." }
    ],
    intro: "<p><b>Late referrals from BHUs</b>, oxytocin in obstruction and no partographs.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The uterine rupture", a: "<b>Second-stage arrest with a moulded head; oxytocin started at the BHU; ruptured on the road.</b>", k: "key", min: 1, why: "Oxytocin in obstruction causes uterine rupture.", sec: "pearls" },
        { t: "Referral timing", a: "<b>Latent phase 11 hours; referral at night in snow; 4 hours on the road.</b>", k: "key", min: 1, why: "Refer at the 8-hour latent, alert-line or 12-hour triggers.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Visit BHUs.", hint: "Each step takes about 1 minute.", items: [
        { t: "Labour records", a: "<b>No partograph or Labour Care Guide; fetal heart recorded once every few hours.</b>", k: "key", min: 1, why: "Charting turns slow progress into a timely decision.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Time from admission to referral", tier: 1, tat: 60, a: "<b>Median 14 hours; most referrals after dark.</b>", k: "key", why: "Shows how far referral lags behind the triggers.", sec: "glance" }
      ] },
      { type: "choose", tag: "Monitor", q: "Monitoring standard in active labour?", sec: "glance",
        teach: "Fetal heart every 30 min in active labour, every 15 min in second stage; maternal pulse every 30 min; VE every 4 hours. Partograph from active labour (Bhutan modified WHO partograph from 4 cm; WHO LCG from 5 cm).",
        options: [
          { t: "Partograph or Labour Care Guide; fetal heart every 30 min (every 15 min in second stage); pulse every 30 min; VE every 4 hours", ok: true, why: "Charting catches slow progress and fetal distress early.", ref: "Midwifery Standards 2018; WHO LCG" },
          { t: "Fetal heart once per shift", ok: false, harm: 20, pit: "late", why: "Fetal distress is missed between checks." },
          { t: "Hourly vaginal examinations", ok: false, harm: 10, why: "VE every 4 hours; more adds infection risk." },
          { t: "Chart only if problems appear", ok: false, harm: 15, pit: "late", why: "Without a chart, problems are recognised late." }
        ] },
      { type: "choose", tag: "Refer", q: "BHU referral triggers?", sec: "glance",
        teach: "Midwifery Standards 2018: BHUs refer if the latent phase passes 8 hours, progress crosses the alert line, or labour passes 12 hours (STG: prolonged = 12 h or more after 4 cm). With a long road, refer now rather than at night or in bad weather.",
        options: [
          { t: "Refer when the latent phase passes 8 hours, progress crosses the alert line or labour passes 12 hours — earlier if the road is long or night is coming", ok: true, why: "Obstruction on the road is the danger of keeping women too long.", ref: "Bhutan Midwifery Standards 2018" },
          { t: "Wait until 24 hours", ok: false, harm: 25, pit: "late", why: "24 hours is far beyond the referral triggers." },
          { t: "Refer only when the fetal heart is lost", ok: false, harm: 25, pit: "late", why: "Waiting for a lost fetal heart is too late for the baby." },
          { t: "Wait for daylight whatever the progress", ok: false, harm: 15, pit: "late", why: "Plan ahead so referral happens before night." }
        ] },
      { type: "choose", tag: "Obstructed", q: "Obstructed labour at a BHU. Management?", sec: "glance",
        teach: "Obstructed: IV Ringer's lactate, catheter, ampicillin, caesarean or urgent referral — no oxytocin. Transfer with a health worker; call ahead.",
        options: [
          { t: "IV Ringer's lactate, bladder catheter, ampicillin, and emergency transfer with a health worker, calling ahead", ok: true, why: "Prepares for caesarean and prevents sepsis and fistula.", ref: "STG §11.6" },
          { t: "Oxytocin infusion to strengthen contractions", ok: false, harm: 25, pit: "oxy", why: "This caused the uterine rupture." },
          { t: "Fundal pressure", ok: false, harm: 20, pit: "oxy", why: "Causes uterine rupture and trauma." },
          { t: "Wait for spontaneous progress", ok: false, harm: 20, pit: "late", why: "Obstruction does not resolve on its own." }
        ] },
      { type: "choose", tag: "Fetal", q: "Fetal heart under 110 with thick meconium.", sec: "scenarios",
        teach: "Fetal heart below 110 with thick meconium: left side, call senior, prepare urgent delivery.",
        options: [
          { t: "Left lateral position, call a senior and prepare for urgent delivery", ok: true, why: "Fetal compromise needs rapid delivery.", ref: "WHO LCG; labour-preg chapter" },
          { t: "Recheck in 2 hours", ok: false, harm: 20, pit: "late", why: "Too slow for fetal distress." },
          { t: "Start oxytocin to speed delivery", ok: false, harm: 20, pit: "oxy", why: "Oxytocin worsens fetal hypoxia here." },
          { t: "Ignore meconium", ok: false, harm: 15, why: "Thick meconium with bradycardia is a warning." }
        ] },
      { type: "choose", tag: "Augment", multi: true, q: "Augmentation rules — select all.", sec: "pearls",
        teach: "Weak contractions: only without obstruction and where caesarean is possible — amniotomy ± oxytocin. Augmenting before 5 cm causes unnecessary interventions and CS; latent phase can be long. Fundal pressure not recommended.",
        options: [
          { t: "Exclude obstruction before any oxytocin", ok: true, why: "Oxytocin in obstruction ruptures the uterus.", ref: "STG §11.6" },
          { t: "Augment only where caesarean is available", ok: true, why: "Augmentation can fail or cause distress.", ref: "labour-preg chapter" },
          { t: "Don't augment before 5 cm", ok: true, why: "The latent phase can be long; early augmentation adds caesareans.", ref: "WHO 2018" },
          { t: "Oxytocin at BHUs for any slow labour", ok: false, harm: 20, pit: "oxy", why: "Unsafe without obstruction excluded and theatre available." }
        ] }
    ],
    debrief: `<ul><li>Partograph/LCG; FHR every 30 min (15 min in 2nd stage); VE every 4 h.</li>
      <li>BHU referral: <b>latent >8 h, alert line, or >12 h</b> — earlier with a long road or night coming.</li>
      <li>Obstructed: <b>RL, catheter, ampicillin, transfer — no oxytocin, no fundal pressure</b>.</li>
      <li>Augment only without obstruction, ≥5 cm, where caesarean is possible.</li></ul>`
  });

  /* ===================== 2. Ectopic ===================== */
  add({
    id: "hod-ectopic-ed-upt-every-woman-pul-plan", chapter: "ectopic-preg", chapterTitle: "Ectopic Pregnancy",
    title: "No pregnancy test, no diagnosis", teaser: "Two women died of ruptured ectopic pregnancy after ED visits. One had lower abdominal pain diagnosed as 'UTI' without a pregnancy test; the other had a pregnancy of unknown location and was sent home with no plan. A third was given methotrexate on a single hCG and lost a wanted intrauterine pregnancy.", specialty: "Gynaecology / Emergency / Leadership", hue: 340, level: 3, diff: 5, band: 7,
    badge: "Test Every Woman With Pain", diagnosis: "Missed and mismanaged ectopic pregnancy",
    patient: "An ED's early-pregnancy care", setting: "Regional referral hospital",
    vitals: { "Ectopic deaths": "2", "Pregnancy test in abdominal pain": "40%", "PUL sent home without plan": "common", "Methotrexate error": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Ruptured ectopic pregnancy kills young women quickly." },
    objectives: [
      { t: "Find it", stages: [3] },
      { t: "Resuscitate and decide", stages: [4, 5] },
      { t: "PUL and methotrexate safety", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "notest", t: "No pregnancy test or no plan for PUL." },
      { id: "mtx", t: "Methotrexate without a certain diagnosis." }
    ],
    intro: "<p><b>Two ectopic deaths</b>: no pregnancy test, PUL sent home, methotrexate on uncertain diagnosis.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The 'UTI' death", a: "<b>24-year-old, lower abdominal pain, no risk factors; no pregnancy test; ruptured 12 hours later.</b>", k: "key", min: 1, why: "A third have no risk factor; test every woman.", sec: "glance" },
        { t: "The PUL death", a: "<b>Positive test, empty uterus on scan; sent home 'come back if worse'; no hCG plan.</b>", k: "key", min: 1, why: "A PUL is a possible ectopic until the location is known.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check ED.", hint: "Each step takes about 1 minute.", items: [
        { t: "Triage protocol", a: "<b>Pregnancy tests not in the triage protocol; kept in the lab.</b>", k: "key", min: 1, why: "Testing at triage finds ectopics early.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Pregnancy testing rate", tier: 1, tat: 60, a: "<b>40% of women of reproductive age with abdominal pain tested.</b>", k: "key", why: "Should be every woman.", sec: "glance" }
      ] },
      { type: "choose", tag: "Test", q: "Who gets a pregnancy test?", sec: "glance",
        teach: "Do a pregnancy test in every woman of reproductive age with abdominal pain, bleeding or collapse. A third have no risk factor.",
        options: [
          { t: "Every woman of reproductive age with abdominal pain, bleeding or collapse — at triage", ok: true, why: "Presentation is atypical and many have no risk factor.", ref: "NICE; ectopic-preg chapter" },
          { t: "Only women with a missed period", ok: false, harm: 20, pit: "notest", why: "Many don't report a missed period." },
          { t: "Only women with risk factors", ok: false, harm: 20, pit: "notest", why: "A third have no risk factor." },
          { t: "Only married women", ok: false, harm: 20, pit: "notest", why: "Assumptions miss ectopics." }
        ] },
      { type: "choose", tag: "Unstable", q: "A 50 kg woman with a positive test is in shock.", sec: "glance",
        teach: "Two large lines, 20 mL/kg fluid then blood (50 kg = 1,000 mL), crossmatch, straight to theatre. Slow pulse with haemoperitoneum can be vagal — still resuscitate and operate.",
        options: [
          { t: "Two large lines, 1,000 mL fluid (20 mL/kg), then blood, crossmatch and straight to theatre", ok: true, why: "Surgery stops the bleeding; delay kills.", ref: "STG §11.3" },
          { t: "10,000 mL fluid first", ok: false, harm: 25, why: "Tenfold error — 20 mL/kg is 1,000 mL." },
          { t: "Wait for a scan before theatre", ok: false, harm: 20, why: "An unstable patient goes straight to theatre." },
          { t: "Pulse is 60, so she isn't bleeding", ok: false, harm: 20, why: "Bradycardia can be vagal in haemoperitoneum." }
        ] },
      { type: "choose", tag: "Stable", q: "Stable woman, positive test. Next?", sec: "glance",
        teach: "Transvaginal scan: adnexal mass with yolk sac or fetal pole separate from the ovary = ectopic. hCG cannot locate a pregnancy. No ultrasound: refer the same day; do not send home. Lives far away and can't return: surgery rather than methotrexate or expectant.",
        options: [
          { t: "Transvaginal scan; if unavailable, refer the same day; choose surgery for women who can't return for follow-up", ok: true, why: "Scan locates the pregnancy; distance favours surgery.", ref: "NICE; ectopic-preg chapter" },
          { t: "Use a single hCG to rule out ectopic", ok: false, harm: 20, pit: "notest", why: "hCG cannot locate a pregnancy." },
          { t: "Send home and scan next week", ok: false, harm: 20, pit: "notest", why: "Rupture can occur at home." },
          { t: "Methotrexate for every positive test with pain", ok: false, harm: 25, pit: "mtx", why: "Harms a possible intrauterine pregnancy." }
        ] },
      { type: "choose", tag: "PUL", q: "Pregnancy of unknown location — standard?", sec: "glance",
        teach: "Two serum hCG levels 48 hours apart; treat as possible ectopic until the location is known. Sending a PUL home without a plan: written advice, 24-hour contact, repeat hCG.",
        options: [
          { t: "Treat as possible ectopic: hCG twice 48 hours apart, written advice and a 24-hour contact number", ok: true, why: "A plan prevents rupture at home.", ref: "NICE; ectopic-preg chapter" },
          { t: "'Come back if worse' with no plan", ok: false, harm: 25, pit: "notest", why: "This is how the second woman died." },
          { t: "One hCG and discharge", ok: false, harm: 20, pit: "notest", why: "Trends need two values 48 hours apart." },
          { t: "Assume miscarriage", ok: false, harm: 20, pit: "notest", why: "Location is unknown until proven." }
        ] },
      { type: "choose", tag: "Methotrexate", multi: true, q: "Methotrexate safety — select all.", sec: "pearls",
        teach: "Methotrexate only with a definite ectopic and IUP excluded. hCG plateau after methotrexate: reassess. NEML lists methotrexate only as 2.5 mg tablets; anti-D not listed — depends on referral hospital supply.",
        options: [
          { t: "Only with a definite ectopic and intrauterine pregnancy excluded", ok: true, why: "Otherwise it destroys a wanted pregnancy.", ref: "NICE" },
          { t: "Follow hCG and reassess if it plateaus", ok: true, why: "Methotrexate treatment can fail.", ref: "ectopic-preg chapter" },
          { t: "Confirm the referral hospital's methotrexate and anti-D supply", ok: true, why: "NEML lists only 2.5 mg tablets and no anti-D.", ref: "NEML 2025" },
          { t: "Methotrexate on a single hCG with no scan", ok: false, harm: 25, pit: "mtx", why: "This caused the lost intrauterine pregnancy." }
        ] }
    ],
    debrief: `<ul><li><b>Pregnancy test for every woman</b> of reproductive age with pain, bleeding or collapse — at triage.</li>
      <li>Unstable: 20 mL/kg (50 kg = 1,000 mL), blood, <b>straight to theatre</b>.</li>
      <li>Stable: TVS; no scan → refer same day; hCG cannot locate. PUL: <b>hCG ×2 48 h apart, written plan, 24-h contact</b>.</li>
      <li>Methotrexate only with a definite ectopic and IUP excluded.</li></ul>`
  });

  /* ===================== 3. Anaemia in pregnancy ===================== */
  add({
    id: "hod-anaemia-anc-ifa-every-woman-iv-iron-34wk", chapter: "anaemia-preg", chapterTitle: "Anaemia in Pregnancy & After Birth",
    title: "Anaemic at delivery", teaser: "A woman with Hb 6.5 g/dL at delivery died of a modest PPH. Your ANC audit: many women don't get IFA until 20 weeks, non-adherence is accepted, Hb at 34 weeks under 10 g/dL is managed with 'more tablets', highland women are under-diagnosed, and albendazole is given as 100 mg from the STG.", specialty: "Obstetrics / Public health / Leadership", hue: 0, level: 3, diff: 5, band: 7,
    badge: "IV Iron, Not More Time", diagnosis: "Anaemia in pregnancy programme failures",
    patient: "An ANC programme", setting: "District hospital and BHUs",
    vitals: { "Anaemic at delivery": "25%", "IFA from booking": "half", "IV iron at 34 weeks": "none", "Albendazole dose": "100 mg" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Anaemic mothers cannot tolerate ordinary blood loss at delivery." },
    objectives: [
      { t: "Prevent and diagnose", stages: [3, 4] },
      { t: "Treat and escalate", stages: [5, 6] },
      { t: "Deworming and after birth", stages: [7] }
    ],
    pitfalls: [
      { id: "wait", t: "Accepting non-adherence or waiting late in pregnancy." },
      { id: "dose", t: "Wrong doses or wrong timing of IV iron." }
    ],
    intro: "<p><b>A death from PPH</b> in a woman with Hb 6.5 g/dL; late IFA and no IV iron.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The woman who died", a: "<b>Hb 9.2 g/dL at 34 weeks, told to keep taking tablets she wasn't taking; Hb 6.5 at delivery; 600 mL blood loss.</b>", k: "key", min: 1, why: "At 34 weeks with Hb under 10, IV iron is needed, not more time.", sec: "pearls" },
        { t: "When does IFA start?", a: "<b>Often from 20 weeks; side effects not addressed.</b>", k: "key", min: 1, why: "IFA from booking; address side effects.", sec: "glance" }
      ] },
      { type: "exam", q: "Check ANC cards.", hint: "Each step takes about 1 minute.", items: [
        { t: "Cards from a highland BHU", a: "<b>Hb 11.2 g/dL recorded as normal at 2,800 m.</b>", k: "key", min: 1, why: "Ignoring altitude under-diagnoses highland women.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Hb at booking and delivery", tier: 1, tat: 60, a: "<b>Anaemia 20% at booking, 25% at delivery.</b>", k: "key", why: "Anaemia worsens through pregnancy despite contact.", sec: "glance" }
      ] },
      { type: "choose", tag: "Prevent", q: "Prevention standard?", sec: "glance",
        teach: "Every woman: IFA (65 mg iron + 0.4 mg folic acid) one tablet daily from booking, through pregnancy and 3 months after birth. Hb at each visit.",
        options: [
          { t: "IFA (65 mg iron + 0.4 mg folic acid) daily from booking to 3 months after birth, with Hb at each visit", ok: true, why: "Daily IFA prevents and treats most anaemia.", ref: "WHO; anaemia-preg chapter" },
          { t: "Start IFA at 20 weeks", ok: false, harm: 15, pit: "wait", why: "Misses months of prevention." },
          { t: "IFA only if anaemic", ok: false, harm: 15, why: "IFA is for every mother, every day." },
          { t: "Folic acid 4 mg instead of IFA", ok: false, harm: 10, why: "Iron is what prevents iron deficiency." }
        ] },
      { type: "choose", tag: "Diagnose", q: "Diagnostic threshold?", sec: "glance",
        teach: "WHO 2024: Hb below 110 g/L (1st and 3rd trimester) or 105 g/L (2nd trimester), plus altitude adjustment. STG: under 11 g/dL (mild 9–11, moderate 7–8.9, severe under 7).",
        options: [
          { t: "Under 110 g/L (105 in the second trimester), adjusted for altitude", ok: true, why: "Altitude raises Hb; unadjusted cut-offs miss highland anaemia.", ref: "WHO 2024; STG §11.1" },
          { t: "Under 70 g/L only", ok: false, harm: 15, why: "That is severe anaemia; diagnosis is much earlier." },
          { t: "Same cut-off at any altitude", ok: false, harm: 10, pit: "wait", why: "Under-diagnoses highland women." },
          { t: "Under 11 mg/dL", ok: false, harm: 10, why: "Wrong unit — the cut-off is 11 g/dL." }
        ] },
      { type: "choose", tag: "Anaemic", q: "Anaemic woman at 24 weeks. Plan?", sec: "glance",
        teach: "Check adherence; IFA once or twice daily; recheck Hb in 2–4 weeks (STG: 2 weeks); deworm after first trimester. IV iron (iron sucrose) in 2nd or 3rd trimester if oral fails, not tolerated, or Hb low after 34 weeks. Refer Hb under 7 g/dL or not improving; suspect thalassaemia (electrophoresis).",
        options: [
          { t: "Check adherence and side effects, IFA once or twice daily, recheck in 2–4 weeks; IV iron sucrose if it fails; refer if under 7 g/dL", ok: true, why: "Early escalation avoids anaemia at delivery.", ref: "STG §11.1; anaemia-preg chapter" },
          { t: "Accept non-adherence", ok: false, harm: 15, pit: "wait", why: "She will be anaemic at delivery." },
          { t: "IV iron in the first trimester", ok: false, harm: 15, pit: "dose", why: "Avoided for limited safety data; second trimester onward." },
          { t: "Keep giving iron despite no response without testing for thalassaemia", ok: false, harm: 10, why: "Missing thalassaemia trait means unneeded iron." }
        ] },
      { type: "choose", tag: "34 weeks", q: "Hb 9.2 g/dL at 34 weeks.", sec: "pearls",
        teach: "A woman at 34 weeks with Hb under 100 g/L needs IV iron, not more time. Plan delivery where blood is available if bleeding risk.",
        options: [
          { t: "IV iron sucrose now and plan delivery where blood is available", ok: true, why: "Oral iron is too slow this late.", ref: "anaemia-preg chapter (pearls)" },
          { t: "Keep taking tablets and recheck at delivery", ok: false, harm: 25, pit: "wait", why: "This is how she reached delivery with Hb 6.5." },
          { t: "Transfuse 2 units now as routine", ok: false, harm: 10, why: "Stable women at 9.2 g/dL get IV iron, not routine transfusion." },
          { t: "Nothing — 9.2 is mild", ok: false, harm: 20, pit: "wait", why: "Too little time remains for oral iron." }
        ] },
      { type: "choose", tag: "Deworm", multi: true, q: "Deworming and after birth — select all.", sec: "pearls",
        teach: "STG prints albendazole as 100 mg; national formulary dose is 400 mg — use 400 mg (chapter flags this inconsistency). Deworm after the first trimester (STG 20 weeks). After birth: Hb after significant bleeding; iron for 3 months; IV iron if Hb under 100 g/L and symptomatic.",
        options: [
          { t: "Albendazole 400 mg after the first trimester — the STG's 100 mg is a misprint", ok: true, why: "400 mg is the formulary dose; flag the STG inconsistency.", ref: "NEML; anaemia-preg chapter" },
          { t: "After birth: check Hb after significant bleeding and continue iron for 3 months", ok: true, why: "Postpartum anaemia is common and treatable.", ref: "anaemia-preg chapter" },
          { t: "IV iron after birth if Hb under 100 g/L and symptomatic", ok: true, why: "Restores Hb quickly for a mother caring for a newborn.", ref: "anaemia-preg chapter" },
          { t: "Albendazole 100 mg as printed in the STG", ok: false, harm: 15, pit: "dose", why: "A misprint; under-dosing fails to deworm." }
        ] }
    ],
    debrief: `<ul><li><b>IFA daily from booking</b> to 3 months postpartum; Hb at each visit.</li>
      <li>Anaemia <110 g/L (105 2nd trimester), <b>altitude-adjusted</b>.</li>
      <li>Address adherence; recheck 2–4 weeks; <b>IV iron sucrose</b> (2nd/3rd trimester) if failing; <b>Hb <100 at 34 weeks → IV iron, not more time</b>; refer <7.</li>
      <li>Albendazole <b>400 mg</b> (STG "100 mg" is a misprint).</li></ul>`
  });

  /* ===================== 4. GDM pathway ===================== */
  add({
    id: "hod-gdm-pathway-ogtt-24-28-insulin-postnatal", chapter: "dm-pregnancy", chapterTitle: "Diabetes in Pregnancy",
    title: "Lost after delivery", teaser: "Your GDM audit: women with previous GDM tested only at 28 weeks, glibenclamide prescribed, babies' glucose not checked (two seized), GDM insulin continued after delivery causing hypoglycaemia, and only 8% of women had the postnatal OGTT. Half of them will have type 2 diabetes within 10 years.", specialty: "Obstetrics / Endocrinology / Leadership", hue: 60, level: 3, diff: 5, band: 7,
    badge: "Book the Six-Week OGTT", diagnosis: "Gestational diabetes pathway failures",
    patient: "A GDM pathway", setting: "Regional referral hospital",
    vitals: { "Previous GDM tested at booking": "few", Glibenclamide: "prescribed", "Neonatal hypoglycaemic seizures": "2", "Postnatal OGTT": "8%" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each missed step harms mothers and babies now and later." },
    objectives: [
      { t: "Screen and diagnose", stages: [3, 4] },
      { t: "Treat and deliver", stages: [5, 6] },
      { t: "After birth", stages: [7] }
    ],
    pitfalls: [
      { id: "late", t: "Late screening or missed postnatal test." },
      { id: "drug", t: "Glibenclamide or continuing insulin after birth." }
    ],
    intro: "<p><b>A GDM pathway</b> with late testing, glibenclamide, missed neonatal glucose and no postnatal OGTT.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The two neonatal seizures", a: "<b>Babies of insulin-treated mothers; no glucose check before the second feed; seized at 6 hours.</b>", k: "key", min: 1, why: "Feed early; check glucose before the second feed.", sec: "pearls" },
        { t: "Postpartum hypoglycaemia", a: "<b>GDM insulin continued at the same dose after delivery.</b>", k: "key", min: 1, why: "Insulin needs fall suddenly after delivery.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check prescriptions.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drug charts", a: "<b>Glibenclamide in several women; two on statins and an ACE inhibitor at booking.</b>", k: "key", min: 1, why: "Insulin or metformin; review medicines before pregnancy.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Screening timing and postnatal testing", tier: 1, tat: 60, a: "<b>Previous-GDM women first tested at 28 weeks; postnatal OGTT 8%.</b>", k: "key", why: "Booking testing and postnatal tests are the gaps.", sec: "glance" }
      ] },
      { type: "choose", tag: "Screen", q: "Screening standard?", sec: "glance",
        teach: "All women: at booking if at risk (including previous GDM), and a 75 g OGTT at 24–28 weeks.",
        options: [
          { t: "Test at booking if at risk (including previous GDM) and a 75 g OGTT at 24–28 weeks for all", ok: true, why: "Early testing finds overt diabetes; universal OGTT finds GDM.", ref: "Bhutan STG; dm-pregnancy chapter" },
          { t: "Previous GDM: wait until 28 weeks", ok: false, harm: 15, pit: "late", why: "Previous GDM means testing at booking." },
          { t: "Test only women with symptoms", ok: false, harm: 15, pit: "late", why: "GDM is usually silent, so screen everyone." },
          { t: "750 g OGTT", ok: false, harm: 15, why: "Tenfold error — the OGTT uses 75 g." }
        ] },
      { type: "choose", tag: "Diagnose", q: "Diagnostic thresholds in the Bhutan STG?", sec: "glance",
        teach: "GDM (Bhutan STG): fasting 100–125 mg/dL and/or 2-hour 140–199. Overt: fasting ≥126, 2-h ≥200, random ≥200 or HbA1c ≥6.5% → manage as pre-existing. WHO/IADPSG: fasting ≥92, 1-h ≥180, 2-h ≥153.",
        options: [
          { t: "GDM: fasting 100–125 and/or 2-hour 140–199 mg/dL; fasting ≥126 or 2-hour ≥200 is overt diabetes", ok: true, why: "Overt diabetes needs management as pre-existing.", ref: "Bhutan STG" },
          { t: "Only fasting over 200 counts", ok: false, harm: 15, why: "A fasting cut-off of 200 misses nearly all GDM." },
          { t: "2-hour 140 is normal in pregnancy", ok: false, harm: 15, why: "A 2-hour value of 140–199 mg/dL is GDM." },
          { t: "HbA1c 6.5% is normal in pregnancy", ok: false, harm: 15, why: "It indicates overt diabetes." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment and targets?", sec: "glance",
        teach: "Diet and walking after meals for 1–2 weeks; if above target: insulin (preferred in Bhutan) or metformin. No glibenclamide. Targets fasting under 95 (Bhutan <105), 1-h under 140 (<155), 2-h under 120 (<126). Steroids raise glucose up to 5 days — plan extra insulin.",
        options: [
          { t: "Diet and post-meal walking for 1–2 weeks, then insulin (preferred) or metformin to Bhutan targets — never glibenclamide", ok: true, why: "Treatment, even diet alone, reduces large babies and birth injury.", ref: "Bhutan STG; dm-pregnancy chapter" },
          { t: "Glibenclamide first line", ok: false, harm: 20, pit: "drug", why: "Use insulin or metformin." },
          { t: "Treatment only if fasting is over 200", ok: false, harm: 15, why: "Treatment targets are far lower than that." },
          { t: "Ignore glucose rises after steroids", ok: false, harm: 10, why: "Steroids raise glucose for up to 5 days." }
        ] },
      { type: "choose", tag: "Deliver", multi: true, q: "Delivery and newborn — select all.", sec: "glance",
        teach: "Deliver 38–39 weeks if well controlled; by 37 weeks if poorly controlled (Bhutan STG). Check baby's glucose — feed early; check before the second feed. Never let a pregnant woman with diabetes fast without a plan.",
        options: [
          { t: "Deliver at 38–39 weeks if well controlled, by 37 weeks if poorly controlled", ok: true, why: "Balances stillbirth risk against prematurity.", ref: "Bhutan STG" },
          { t: "Feed the baby early and check glucose before the second feed", ok: true, why: "Prevents neonatal hypoglycaemic seizures.", ref: "dm-pregnancy chapter" },
          { t: "A plan for any fasting (scans, religious fasts)", ok: true, why: "Ketosis develops quickly in pregnancy.", ref: "dm-pregnancy chapter" },
          { t: "Check the baby's glucose only if symptomatic", ok: false, harm: 20, why: "This led to the two seizures." }
        ] },
      { type: "choose", tag: "After", q: "After birth?", sec: "glance",
        teach: "Stop GDM treatment; cut pre-existing doses. OGTT at 6 weeks (and 6 months), then glucose every year — half develop type 2 diabetes within 10 years. Book the postpartum test before discharge.",
        options: [
          { t: "Stop GDM insulin, book the 6-week OGTT before discharge, then yearly glucose", ok: true, why: "Half develop type 2 diabetes within 10 years.", ref: "dm-pregnancy chapter" },
          { t: "Continue GDM insulin at the same dose", ok: false, harm: 20, pit: "drug", why: "Causes postpartum hypoglycaemia." },
          { t: "No follow-up — GDM ends with delivery", ok: false, harm: 15, pit: "late", why: "Type 2 diabetes risk remains high." },
          { t: "Tell her to arrange the test herself", ok: false, harm: 10, pit: "late", why: "Booking before discharge is what works." }
        ] }
    ],
    debrief: `<ul><li>Test at booking if at risk; <b>75 g OGTT at 24–28 weeks</b>.</li>
      <li>Bhutan GDM: fasting 100–125 and/or 2-h 140–199; ≥126/≥200 = overt.</li>
      <li>Diet 1–2 weeks → <b>insulin (preferred) or metformin</b>; no glibenclamide; deliver 38–39 weeks (≤37 if poor control); <b>baby's glucose before second feed</b>.</li>
      <li><b>Stop GDM insulin after birth</b>; book 6-week OGTT; yearly glucose.</li></ul>`
  });

  /* ===================== 5. Family planning ===================== */
  add({
    id: "hod-fp-clinic-quick-start-mec-dmpa-grace-ec", chapter: "contraception-adult", chapterTitle: "Contraception & Emergency Contraception",
    title: "Come back with your next period", teaser: "Your family planning clinic tells women to return with their next period before starting any method; several were pregnant by then. Women on rifampicin are given the combined pill, a 38-year-old smoker with migraine with aura is on the COC, women late for DMPA are turned away, and emergency contraception is only levonorgestrel 'within 24 hours'.", specialty: "Family planning / Leadership", hue: 300, level: 3, diff: 5, band: 7,
    badge: "Quick Start, Not Next Period", diagnosis: "Family planning clinic practice gaps",
    patient: "A family planning clinic", setting: "District hospital MCH clinic",
    vitals: { "Wait for next period": "routine", "Pregnant while waiting": "several", "COC with rifampicin": "yes", "Late DMPA turned away": "common" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each barrier leads to unintended pregnancies." },
    objectives: [
      { t: "Start today", stages: [3] },
      { t: "Safe method choice", stages: [4, 5] },
      { t: "Emergency contraception", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "wait", t: "Barriers to starting or continuing." },
      { id: "mec", t: "Ignoring eligibility criteria or interactions." }
    ],
    intro: "<p><b>A family planning clinic</b> with avoidable barriers and unsafe COC prescribing.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Why were women pregnant at follow-up?", a: "<b>Told to come back with the next period; had sex in between.</b>", k: "key", min: 1, why: "Waiting for the next period leads to unintended pregnancy.", sec: "pearls" },
        { t: "COC prescriptions", a: "<b>A woman on rifampicin for TB; a 38-year-old smoker with migraine with aura.</b>", k: "key", min: 1, why: "Rifampicin causes COC failure; smoking 35+ and aura are MEC contraindications.", sec: "pearls" }
      ] },
      { type: "exam", q: "Sit in clinic.", hint: "Each step takes about 1 minute.", items: [
        { t: "What is offered?", a: "<b>Pills and condoms mainly; implants and IUDs rarely mentioned; no copper IUD for EC.</b>", k: "key", min: 1, why: "Implants and IUDs are the most effective methods.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Method mix and discontinuation", tier: 1, tat: 60, a: "<b>Mostly pills and DMPA; many DMPA users lapse after a late visit.</b>", k: "key", why: "Shows where women are lost.", sec: "glance" }
      ] },
      { type: "choose", tag: "Quick start", q: "A woman wants contraception today, mid-cycle.", sec: "pearls",
        teach: "Quick start — don't wait for the next period. Exclude pregnancy reasonably, start today, use backup for 7 days, pregnancy test later if needed.",
        options: [
          { t: "Quick start today, with backup for 7 days and a later pregnancy test if indicated", ok: true, why: "Waiting for the next period leads to unintended pregnancy.", ref: "WHO SPR; contraception-adult chapter" },
          { t: "Come back with your next period", ok: false, harm: 20, pit: "wait", why: "Several women became pregnant while waiting." },
          { t: "Refuse unless she has a negative blood test", ok: false, harm: 15, pit: "wait", why: "A blood test before starting is an unnecessary barrier." },
          { t: "Condoms only until the next period", ok: false, harm: 10, pit: "wait", why: "Less effective than quick start." }
        ] },
      { type: "choose", tag: "MEC", multi: true, q: "Method safety — select all.", sec: "glance",
        teach: "COC — check MEC (smoking 35+, migraine aura, BP, postpartum). COC with rifampicin fails — DMPA or IUD. Most effective: implant, IUD, sterilisation (under 1% per year). Bhutan provides methods free.",
        options: [
          { t: "No COC for a smoker aged 35+ or migraine with aura; check BP and postpartum status", ok: true, why: "These carry unacceptable stroke and clot risk.", ref: "WHO MEC" },
          { t: "Rifampicin users: DMPA or IUD, not the COC", ok: true, why: "Rifampicin makes the COC fail.", ref: "contraception-adult chapter" },
          { t: "Offer implants and IUDs, the most effective methods", ok: true, why: "Under 1% failure per year.", ref: "contraception-adult chapter" },
          { t: "COC for everyone who asks", ok: false, harm: 20, pit: "mec", why: "Ignores MEC contraindications." }
        ] },
      { type: "choose", tag: "DMPA", q: "DMPA schedule and late visits?", sec: "glance",
        teach: "DMPA 150 mg IM every 12 weeks (±4 weeks grace). DMPA 5 weeks late: pregnancy test, EC if recent sex, reinject, backup 7 days.",
        options: [
          { t: "150 mg IM every 12 weeks with 4 weeks' grace; if later, pregnancy test, EC if recent sex, reinject and backup for 7 days", ok: true, why: "Women are kept on the method rather than turned away.", ref: "WHO SPR; contraception-adult chapter" },
          { t: "Turn away women who are late", ok: false, harm: 20, pit: "wait", why: "Leads to unintended pregnancy." },
          { t: "1,500 mg IM", ok: false, harm: 25, why: "That is tenfold the 150 mg DMPA dose." },
          { t: "Every 6 months", ok: false, harm: 15, why: "DMPA is given every 12 weeks, not 6 months." }
        ] },
      { type: "choose", tag: "EC", q: "Emergency contraception options?", sec: "glance",
        teach: "Emergency: copper IUD (within 5 days) or levonorgestrel 1.5 mg.",
        options: [
          { t: "Copper IUD within 5 days (most effective, and ongoing contraception) or levonorgestrel 1.5 mg", ok: true, why: "Offer both; the copper IUD works longest after sex.", ref: "contraception-adult chapter" },
          { t: "Levonorgestrel only within 24 hours", ok: false, harm: 15, why: "Options extend beyond 24 hours, including the copper IUD." },
          { t: "Levonorgestrel 15 mg", ok: false, harm: 20, why: "That is tenfold the 1.5 mg levonorgestrel dose." },
          { t: "No EC after 24 hours", ok: false, harm: 15, why: "A copper IUD works up to 5 days." }
        ] },
      { type: "choose", tag: "Access", q: "Programme fix?", sec: "glance",
        teach: "Bhutan's family planning programme provides condoms, COC, POP, DMPA, implants, copper IUDs, EC and sterilisation free.",
        options: [
          { t: "Quick start, the full free method mix including implants and IUDs, copper IUD for EC, and no turning away late DMPA users", ok: true, why: "Removes the barriers that caused the pregnancies.", ref: "Bhutan FP programme" },
          { t: "Charge for implants to reduce demand", ok: false, harm: 15, pit: "wait", why: "Methods are free in Bhutan." },
          { t: "Require husband's consent", ok: false, harm: 15, pit: "wait", why: "An unnecessary barrier to care." },
          { t: "Pills and condoms only", ok: false, harm: 10, why: "Limits access to the most effective methods." }
        ] }
    ],
    debrief: `<ul><li><b>Quick start</b> today with 7 days' backup — don't wait for the next period.</li>
      <li>MEC: no COC for smokers 35+ or migraine with aura; <b>rifampicin → DMPA or IUD</b>; offer implants/IUDs.</li>
      <li>DMPA <b>150 mg IM every 12 weeks (±4 weeks)</b>; if later: pregnancy test, EC, reinject, backup 7 days.</li>
      <li>EC: <b>copper IUD within 5 days</b> or levonorgestrel 1.5 mg.</li></ul>`
  });
})();
