/* Clinical Quest cases, set 417 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — child growth and
   nutrition (batch 3, set 7). An MCH clinic that weighs but never plots or measures length, a postnatal ward that
   allows butter and honey before colostrum, a school-health programme that shames overweight children and misses a
   slipped hip, an infant with rickets given vitamin D without calcium, and a measles ward with no vitamin A. Every
   finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); the IMNCI booklet's
   postpartum maternal vitamin A dose is flagged against current WHO advice. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Growth monitoring ===================== */
  add({
    id: "hod-growth-monitoring-plot-length-muac-oedema", chapter: "growth-monitoring", chapterTitle: "Growth Monitoring in Children",
    title: "Weighed but never plotted", teaser: "Your MCH clinics weigh every child but write the number without plotting it; length is never measured, so stunting is invisible; an outreach clinic with a broken scale skipped screening for a month; and a child with swollen feet but normal weight was sent home — kwashiorkor.", specialty: "Paediatrics / Nutrition / Leadership", hue: 120, level: 3, diff: 5, band: 7,
    badge: "Plot It and Measure Length", diagnosis: "Growth monitoring failures",
    patient: "A dzongkhag's growth monitoring", setting: "MCH clinics and outreach",
    vitals: { "Weights plotted": "rarely", "Length measured": "never", "Broken scale": "screening stopped", "Kwashiorkor missed": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Malnourished children are far more likely to die of common infections." },
    objectives: [
      { t: "Plot and measure", stages: [3, 4] },
      { t: "Detect SAM", stages: [5, 6] },
      { t: "Interpret short stature", stages: [7] }
    ],
    pitfalls: [
      { id: "plot", t: "Weighing without plotting or measuring length." },
      { id: "sam", t: "Missing SAM by oedema or MUAC." }
    ],
    intro: "<p><b>Growth monitoring</b> that weighs without plotting and never measures length.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The kwashiorkor case", a: "<b>Swollen feet; weight 'normal'; sent home; admitted 2 weeks later very ill.</b>", k: "key", min: 1, why: "Bilateral pitting oedema is SAM regardless of weight.", sec: "scenarios" },
        { t: "MCH card practice", a: "<b>Weights written as numbers; no plots; no length.</b>", k: "key", min: 1, why: "One weight, no plot, misses faltering; weighing only misses stunting.", sec: "pearls" }
      ] },
      { type: "exam", q: "Outreach visit.", hint: "Each step takes about 1 minute.", items: [
        { t: "Equipment", a: "<b>Broken scale; no MUAC tapes; no length board.</b>", k: "key", min: 1, why: "MUAC and oedema check still detect SAM without a scale.", sec: "scenarios" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Stunting", tier: 1, tat: 60, a: "<b>Stunting remains common; not tracked in clinic records.</b>", k: "key", why: "Watch length as well as weight.", sec: "glance" }
      ] },
      { type: "choose", tag: "Plot", q: "What makes growth monitoring useful?", sec: "glance",
        teach: "Regular weighing and measuring, plotted on WHO charts, detects faltering early. Weight: regain birth weight by 2 weeks; 25–30 g/day to 3 months; ×2 by 5 months; ×3 by 12 months. Length +25 cm in year 1. Head ~35 cm at birth, +1 cm/month in year 1. IMNCI: C4CD Plus and Bhutan Child Development Screening Tool at every visit.",
        options: [
          { t: "Plot weight and length on WHO charts every visit and compare with the last plot, plus development screening", ok: true, why: "Trends catch faltering and stunting early.", ref: "IMNCI 2024; growth-monitoring chapter" },
          { t: "Write the weight in the book", ok: false, harm: 15, pit: "plot", why: "A number without a plot misses faltering." },
          { t: "Weigh only", ok: false, harm: 15, pit: "plot", why: "Weighing alone misses stunting." },
          { t: "Measure once a year", ok: false, harm: 10, pit: "plot", why: "Too infrequent to catch faltering." }
        ] },
      { type: "choose", tag: "Expected", q: "A 5-month-old born at 3 kg now weighs 4.5 kg.", sec: "glance",
        teach: "Weight doubles by 5 months (3 kg → about 6 kg); 25–30 g/day to 3 months.",
        options: [
          { t: "Faltering — expected about 6 kg (double birth weight); assess feeding, illness and care", ok: true, why: "Early action corrects faltering.", ref: "growth-monitoring chapter" },
          { t: "Normal for 5 months", ok: false, harm: 15, pit: "plot", why: "Weight should have doubled." },
          { t: "Expected 45 kg", ok: false, harm: 10, why: "A tenfold error in expectation." },
          { t: "Recheck in a year", ok: false, harm: 15, pit: "plot", why: "Faltering needs action now." }
        ] },
      { type: "choose", tag: "SAM", multi: true, q: "SAM criteria — select all.", sec: "glance",
        teach: "SAM: weight-for-height under −3 Z, MUAC under 115 mm, or bilateral oedema. Ignoring oedema misses kwashiorkor — press both feet.",
        options: [
          { t: "Weight-for-height below −3 Z", ok: true, why: "Below −3 Z means severe wasting.", ref: "WHO; IMNCI" },
          { t: "MUAC under 115 mm", ok: true, why: "MUAC works without a scale.", ref: "WHO; IMNCI" },
          { t: "Bilateral pitting oedema, whatever the weight", ok: true, why: "Bilateral oedema means kwashiorkor.", ref: "growth-monitoring chapter" },
          { t: "Normal weight excludes SAM", ok: false, harm: 20, pit: "sam", why: "Oedema hides weight loss." }
        ] },
      { type: "choose", tag: "No scale", q: "Scale broken at outreach.", sec: "scenarios",
        teach: "MUAC and oedema check still detect SAM.",
        options: [
          { t: "Continue screening with MUAC tapes and oedema checks, and replace the scale", ok: true, why: "MUAC and oedema still detect SAM.", ref: "growth-monitoring chapter" },
          { t: "Cancel screening", ok: false, harm: 20, pit: "sam", why: "Cancelling screening leaves SAM undetected." },
          { t: "Estimate weight by eye", ok: false, harm: 10, pit: "plot", why: "Estimating by eye is unreliable." },
          { t: "Wait for a new scale next quarter", ok: false, harm: 15, pit: "sam", why: "Waiting a quarter means children are missed." }
        ] },
      { type: "choose", tag: "Short", q: "Short child, normal weight-for-height, short parents.", sec: "scenarios",
        teach: "Likely genetic; check velocity over time.",
        options: [
          { t: "Probably familial — measure height velocity over time", ok: true, why: "Normal velocity with short parents is reassuring.", ref: "growth-monitoring chapter" },
          { t: "Full endocrine work-up at once", ok: false, harm: 5, why: "Check height velocity first." },
          { t: "Ignore — never remeasure", ok: false, harm: 10, pit: "plot", why: "Falling velocity needs action." },
          { t: "Treat as SAM", ok: false, harm: 10, pit: "sam", why: "Weight-for-height is normal." }
        ] }
    ],
    debrief: `<ul><li><b>Plot weight and length</b> on WHO charts every visit; development screening.</li>
      <li>Weight ×2 by 5 months, ×3 by 12; length +25 cm in year 1.</li>
      <li>SAM: WHZ <−3, <b>MUAC <115 mm</b>, or <b>bilateral oedema</b> whatever the weight.</li>
      <li>Broken scale: keep screening with MUAC and oedema; short with short parents → velocity.</li></ul>`
  });

  /* ===================== 2. Breastfeeding ===================== */
  add({
    id: "hod-breastfeeding-first-hour-attach-no-prelacteal-hiv", chapter: "breastfeeding", chapterTitle: "Breastfeeding Support & Common Problems",
    title: "Butter before colostrum", teaser: "Your postnatal ward audit: grandmothers give butter, honey or sugar water before the first feed; caesarean babies are separated for hours; 'not enough milk' is answered with formula without anyone watching a feed; mothers with mastitis are told to stop; and water is given in hot weather.", specialty: "Neonatology / Midwifery / Leadership", hue: 340, level: 3, diff: 5, badge: "Colostrum First", band: 7,
    diagnosis: "Breastfeeding support failures",
    patient: "A postnatal ward", setting: "Regional referral hospital",
    vitals: { "Prelacteal feeds": "common", "Caesarean separation": "hours", "Formula for 'not enough milk'": "routine", "Stop for mastitis": "yes" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each lost breastfeeding day raises diarrhoea, pneumonia and malnutrition risk." },
    objectives: [
      { t: "First hour", stages: [3, 4] },
      { t: "Attachment and supply", stages: [5, 6] },
      { t: "Special situations", stages: [7] }
    ],
    pitfalls: [
      { id: "pre", t: "Prelacteal feeds, water or separation." },
      { id: "formula", t: "Formula without assessment or stopping for mastitis." }
    ],
    intro: "<p><b>A postnatal ward</b> with prelacteal feeds, separation and formula for 'not enough milk'.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "First feeds", a: "<b>Butter and honey given by grandmothers; first breastfeed at 4–6 hours.</b>", k: "key", min: 1, why: "Prelacteal feeds cause infection and delay breastfeeding.", sec: "pearls" },
        { t: "Formula prescriptions", a: "<b>Given for 'not enough milk' without watching a feed.</b>", k: "key", min: 1, why: "Supply falls further; assess attachment and weight first.", sec: "pearls" }
      ] },
      { type: "exam", q: "Watch a feed.", hint: "Each step takes about 1 minute.", items: [
        { t: "Attachment", a: "<b>Mouth not wide, lower lip in, chin off breast; mother's nipples cracked.</b>", k: "key", min: 1, why: "Most problems come from poor attachment.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Exclusive breastfeeding at discharge", tier: 1, tat: 60, a: "<b>60%; lower after caesarean.</b>", k: "key", why: "Separation and formula drive it down.", sec: "glance" }
      ] },
      { type: "choose", tag: "First hour", q: "First-hour standard?", sec: "glance",
        teach: "Skin-to-skin and breastfeed within 1 hour; no prelacteal feeds — no sugar water, honey, butter or water. Don't separate babies born by caesarean or instrumental delivery. Family insists on butter/honey: explain colostrum protects; involve elders respectfully.",
        options: [
          { t: "Skin-to-skin and breastfeeding within the first hour, after caesarean too, with no butter, honey or water", ok: true, why: "Colostrum protects; prelacteal feeds harm.", ref: "Bhutan IMNCI 2024; WHO" },
          { t: "Butter or honey as tradition", ok: false, harm: 15, pit: "pre", why: "Infection and delayed breastfeeding." },
          { t: "Separate caesarean babies for 6 hours", ok: false, harm: 15, pit: "pre", why: "Separation delays breastfeeding." },
          { t: "Sugar water until milk comes in", ok: false, harm: 15, pit: "pre", why: "Colostrum alone is enough on day 1." }
        ] },
      { type: "choose", tag: "Elders", q: "A grandmother insists on butter for the newborn.", sec: "scenarios",
        teach: "Explain colostrum protects the baby; prelacteal feeds harm; involve the elders respectfully.",
        options: [
          { t: "Respectfully explain to the elders that colostrum protects the baby and butter can cause infection", ok: true, why: "Engaging elders changes family practice.", ref: "breastfeeding chapter" },
          { t: "Allow a small amount", ok: false, harm: 10, pit: "pre", why: "Even a small amount is still harmful." },
          { t: "Order the grandmother out", ok: false, harm: 10, why: "Respectful involvement works better." },
          { t: "Say nothing", ok: false, harm: 10, pit: "pre", why: "Saying nothing lets the harm continue." }
        ] },
      { type: "choose", tag: "Attachment", multi: true, q: "Good attachment and position — select all.", sec: "glance",
        teach: "Attachment: mouth wide open, lower lip turned out, chin touching breast, more areola above than below. Position: body supported, head-neck-body in line, facing mother, tummy to tummy. Enough milk: 8+ feeds/24 h; 6+ wet nappies after day 5; regains birth weight by 10–14 days.",
        options: [
          { t: "Mouth wide, lower lip out, chin on the breast, more areola above than below", ok: true, why: "Signs of good attachment.", ref: "IMNCI 2024" },
          { t: "Body supported, in line and facing the mother, tummy to tummy", ok: true, why: "Good position supports attachment.", ref: "IMNCI 2024" },
          { t: "Judge supply by 8+ feeds, 6+ wet nappies after day 5 and weight regained by 10–14 days", ok: true, why: "Objective signs of enough milk.", ref: "breastfeeding chapter" },
          { t: "Judge supply by how full the breasts feel", ok: false, harm: 10, pit: "formula", why: "Breast fullness is an unreliable sign." }
        ] },
      { type: "choose", tag: "Not enough", q: "A mother says she has 'not enough milk'.", sec: "pearls",
        teach: "Advising formula without watching a feed: supply falls further — assess attachment and weight first. Bottle teats while establishing: nipple confusion — cup or spoon. Expressing: by hand at least 8 times/24 h if separated.",
        options: [
          { t: "Watch a feed, correct attachment, check nappies and weight, and feed more often", ok: true, why: "Most supply problems come from attachment or too few feeds.", ref: "breastfeeding chapter" },
          { t: "Start formula by bottle", ok: false, harm: 15, pit: "formula", why: "Bottle formula makes supply fall further." },
          { t: "Give water between feeds", ok: false, harm: 15, pit: "pre", why: "Less milk intake; infection." },
          { t: "Stop night feeds", ok: false, harm: 10, pit: "formula", why: "Stopping night feeds reduces supply." }
        ] },
      { type: "choose", tag: "Special", multi: true, q: "Special situations — select all.", sec: "pearls",
        teach: "Mastitis: keep feeding (stopping raises abscess risk). Mother on medicine: most compatible — avoid needless weaning. Hot weather: breast milk alone to 6 months, no water. Bhutan HIV guideline 2024: HIV-exposed infants not breastfed; formula supplied 2 years; lactation suppressed (pyridoxine 100 mg × 5 days, firm bra, paracetamol). Returning to work: practise expression weeks before.",
        options: [
          { t: "Keep breastfeeding through mastitis", ok: true, why: "Stopping raises abscess risk.", ref: "breastfeeding chapter" },
          { t: "Check medicines before advising weaning — most are compatible", ok: true, why: "Checking drugs avoids needless weaning.", ref: "breastfeeding chapter" },
          { t: "Mothers living with HIV: no breastfeeding, government formula for 2 years, per the Bhutan HIV guideline", ok: true, why: "The national policy for HIV-exposed infants.", ref: "Bhutan HIV guideline 2024" },
          { t: "Water in hot weather before 6 months", ok: false, harm: 15, pit: "pre", why: "Less milk intake and infection." }
        ] }
    ],
    debrief: `<ul><li><b>Skin-to-skin and breastfeed within 1 hour</b>, after caesarean too; no butter, honey, sugar water or water.</li>
      <li>Attachment: wide mouth, lip out, chin on breast; enough milk = 8+ feeds, 6+ wet nappies, weight regained by 10–14 days.</li>
      <li>"Not enough milk": <b>watch a feed</b> before formula; cup not bottle.</li>
      <li>Keep feeding in mastitis; check drugs; HIV: national formula policy.</li></ul>`
  });

  /* ===================== 3. Child obesity ===================== */
  add({
    id: "hod-child-obesity-who-charts-family-scfe-acanthosis", chapter: "obesity-child", chapterTitle: "Overweight and obesity in children and adolescents",
    title: "Lectured about weight", teaser: "Your school health programme uses adult BMI cut-offs for children, lectures overweight children in front of classmates, orders thyroid tests for every overweight tall child, never checks BP or neck skin, and an obese 12-year-old's 'knee pain' was a slipped capital femoral epiphysis found late.", specialty: "Paediatrics / School health / Leadership", hue: 30, level: 3, diff: 5, band: 7,
    badge: "Health, Not Weight", diagnosis: "Childhood obesity programme failures",
    patient: "A school health programme", setting: "Urban schools, Thimphu",
    vitals: { "Adult BMI cut-offs": "used", "Public weighing": "yes", "Thyroid tests": "routine", "SCFE missed": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Shame drives disengagement; missed comorbidity causes lasting harm." },
    objectives: [
      { t: "Classify correctly", stages: [3] },
      { t: "Screen and investigate", stages: [4, 5] },
      { t: "Family plan", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "class", t: "Adult cut-offs or needless tests." },
      { id: "shame", t: "Blaming the child or missing comorbidity." }
    ],
    intro: "<p><b>A school programme</b> using adult BMI cut-offs, public weighing and missing a slipped hip.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The 12-year-old", a: "<b>Obese, limping, 'knee pain' for weeks; hips never examined.</b>", k: "key", min: 1, why: "Knee pain may be SCFE — examine the hips.", sec: "pearls" },
        { t: "Weighing sessions", a: "<b>Children weighed in class; overweight children lectured publicly.</b>", k: "key", min: 1, why: "Blaming causes disengagement and eating disorders.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check records.", hint: "Each step takes about 1 minute.", items: [
        { t: "Screening", a: "<b>Adult BMI 25/30 cut-offs; no BP; acanthosis not looked for.</b>", k: "key", min: 1, why: "Use WHO charts; check BP and acanthosis every visit.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Drivers", tier: 1, tat: 60, a: "<b>Packaged snacks, noodles, sweet drinks, sugared milk tea, large rice servings, less walking, more screens.</b>", k: "key", why: "Shapes the family and school plan.", sec: "glance" }
      ] },
      { type: "choose", tag: "Classify", q: "How is a 9-year-old classified?", sec: "glance",
        teach: "5–19 years: BMI-for-age > +1 SD overweight, > +2 SD obesity; under 5: weight-for-height > +2 SD overweight, > +3 SD obesity (WHO). Adult BMI cut-offs misclassify.",
        options: [
          { t: "BMI-for-age on WHO charts: above +1 SD overweight, above +2 SD obesity", ok: true, why: "Child cut-offs are age-specific.", ref: "WHO" },
          { t: "Adult BMI 25 and 30", ok: false, harm: 10, pit: "class", why: "Adult cut-offs misclassify children." },
          { t: "Visual impression", ok: false, harm: 10, pit: "class", why: "Estimating by eye is unreliable." },
          { t: "Weight alone", ok: false, harm: 10, pit: "class", why: "Weight alone ignores height and age." }
        ] },
      { type: "choose", tag: "Screen", multi: true, q: "Comorbidity screening — select all.", sec: "glance",
        teach: "Screen BP, acanthosis, snoring, hips; labs ≥10 y. 13-year-old with dark velvety neck and polyuria: glucose/HbA1c. Endocrine cause only if height growth slows (TSH, cortisol). Thyroid tests in every obese tall child: low yield.",
        options: [
          { t: "BP, acanthosis nigricans, snoring and hip examination at every visit", ok: true, why: "Routine checks find comorbidity early.", ref: "obesity-child chapter" },
          { t: "Glucose or HbA1c with acanthosis or polyuria", ok: true, why: "Type 2 diabetes is possible.", ref: "obesity-child chapter" },
          { t: "Endocrine tests only if height growth slows", ok: true, why: "Tall obese children rarely have an endocrine cause.", ref: "obesity-child chapter" },
          { t: "Thyroid tests for every overweight child", ok: false, harm: 5, pit: "class", why: "Routine thyroid tests are low yield." }
        ] },
      { type: "choose", tag: "Hip", q: "Obese 12-year-old boy with knee pain and a limp.", sec: "scenarios",
        teach: "Hip X-ray (frog-leg) for SCFE — non-weight-bearing, refer. Missing SCFE as knee pain: avascular necrosis.",
        options: [
          { t: "Frog-leg hip X-ray for slipped capital femoral epiphysis; non-weight-bearing and refer", ok: true, why: "Late SCFE causes avascular necrosis.", ref: "obesity-child chapter" },
          { t: "Knee X-ray and rest", ok: false, harm: 15, pit: "shame", why: "A knee X-ray misses SCFE." },
          { t: "Tell him to lose weight first", ok: false, harm: 15, pit: "shame", why: "Misses an urgent hip problem." },
          { t: "Physiotherapy for the knee", ok: false, harm: 15, pit: "shame", why: "Knee physio delays SCFE diagnosis." }
        ] },
      { type: "choose", tag: "Talk", q: "How should the conversation go?", sec: "glance",
        teach: "Talk about health, not weight, without shame; treat the whole family. Parents feel blamed: non-judgemental language; small goals. Plan: drinks, portions, activity, screens, sleep. Goal: slower weight gain as height grows. Review every 3 months.",
        options: [
          { t: "Talk about health with the whole family, without shame, setting small goals on drinks, portions, activity, screens and sleep", ok: true, why: "Family-centred kindness keeps families engaged.", ref: "Merck; obesity-child chapter" },
          { t: "Public weighing to motivate", ok: false, harm: 15, pit: "shame", why: "Shame and eating disorders." },
          { t: "Strict diet for the child alone", ok: false, harm: 10, pit: "shame", why: "The whole family needs to change." },
          { t: "Aim for rapid weight loss", ok: false, harm: 10, pit: "shame", why: "The goal is slower gain as height grows." }
        ] },
      { type: "choose", tag: "School", q: "What can schools change?", sec: "glance",
        teach: "Schools can lead: water instead of sweet drinks, daily physical activity; use MCH handbook and school health programme to plot growth.",
        options: [
          { t: "Water instead of sweet drinks, daily physical activity, and private growth plotting by the school health team", ok: true, why: "Changes the environment without shaming.", ref: "obesity-child chapter" },
          { t: "Sell more snacks to fund sports", ok: false, harm: 10, why: "More snacks worsen the drivers." },
          { t: "Exclude overweight children from sport", ok: false, harm: 15, pit: "shame", why: "Overweight children need activity most." },
          { t: "Nothing — it's the family's problem", ok: false, harm: 10, why: "Schools shape daily habits." }
        ] }
    ],
    debrief: `<ul><li>Classify on <b>WHO charts</b> (5–19 y BMI-for-age > +1 SD overweight, > +2 SD obesity).</li>
      <li>Check BP, acanthosis, snoring, hips; glucose if acanthosis/polyuria; endocrine tests only if height slows.</li>
      <li><b>Knee pain + limp → hip X-ray for SCFE</b>.</li>
      <li>Health not weight, whole family, small goals; schools: water, daily activity, private plotting.</li></ul>`
  });

  /* ===================== 4. Rickets ===================== */
  add({
    id: "hod-rickets-infant-400iu-vitd-with-calcium-seizure-ca", chapter: "rickets-child", chapterTitle: "Rickets & Osteomalacia",
    title: "Vitamin D without calcium", teaser: "A wrapped, exclusively breastfed 9-month-old kept indoors had wide wrists and bowed legs; she was given vitamin D only and didn't heal. Another infant had seizures; calcium wasn't checked and she later had cardiomyopathy. No infant in your clinic receives vitamin D, and high-dose cholecalciferol isn't on the NEML.", specialty: "Paediatrics / Nutrition / Leadership", hue: 45, level: 3, diff: 5, band: 7,
    badge: "Vitamin D With Calcium", diagnosis: "Rickets prevention and treatment failures",
    patient: "A paediatric clinic's rickets care", setting: "District hospital",
    vitals: { "Vitamin D without calcium": "1", "Hypocalcaemic seizure missed": "1", "Infant vitamin D": "none", "High-dose D3 on NEML": "no" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Untreated rickets deforms bones and hypocalcaemia can kill." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Prevent", stages: [7] }
    ],
    pitfalls: [
      { id: "treat", t: "Vitamin D without calcium or missing hypocalcaemia." },
      { id: "prevent", t: "No infant vitamin D or sunlight advice." }
    ],
    intro: "<p><b>Rickets</b> treated with vitamin D alone and a missed hypocalcaemic seizure.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The 9-month-old", a: "<b>Kept indoors, wrapped, exclusively breastfed without vitamin D; wide wrists, bowing.</b>", k: "key", min: 1, why: "Rickets occurs even in sunny Bhutan in wrapped indoor infants.", sec: "glance" },
        { t: "The seizing infant", a: "<b>Seizures; glucose checked, calcium not; later cardiomyopathy.</b>", k: "key", min: 1, why: "Check calcium in infant seizures.", sec: "pearls" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Supplies", a: "<b>Only calcium + D3 (250–600 IU) combination tablets; no high-dose cholecalciferol.</b>", k: "key", min: 1, why: "Check supply at referral hospitals.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests for the 9-month-old.", items: [
        { t: "ALP, phosphate, wrist X-ray", tier: 2, tat: 60, a: "<b>ALP high, phosphate low, wrist cupping.</b>", k: "key", why: "Confirms rickets.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", multi: true, q: "Signs and tests — select all.", sec: "glance",
        teach: "Signs: wide wrists, bowing, rosary, delayed walking, tetany. Tests: ALP high, phosphate low, X-ray wrist cupping. Risk: indoors, wrapped, exclusively breastfed without vitamin D, low calcium diet.",
        options: [
          { t: "Wide wrists, bowed legs, rickety rosary, delayed walking or tetany", ok: true, why: "These are the classic rickets signs.", ref: "rickets-child chapter" },
          { t: "High ALP, low phosphate and wrist cupping on X-ray", ok: true, why: "These results confirm the diagnosis.", ref: "rickets-child chapter" },
          { t: "Ask about indoor wrapping and vitamin D in breastfed infants", ok: true, why: "Key risks even in a sunny country.", ref: "rickets-child chapter" },
          { t: "Rickets can't happen in sunny Bhutan", ok: false, harm: 15, pit: "prevent", why: "It occurs in wrapped indoor infants." }
        ] },
      { type: "choose", tag: "Seizure", q: "An infant with seizures.", sec: "pearls",
        teach: "Missing hypocalcaemic seizures: death/cardiomyopathy — check calcium in infant seizures.",
        options: [
          { t: "Check calcium (and glucose) in every infant seizure", ok: true, why: "Hypocalcaemia causes seizures and cardiomyopathy.", ref: "rickets-child chapter" },
          { t: "Glucose only", ok: false, harm: 20, pit: "treat", why: "Checking glucose alone misses hypocalcaemia." },
          { t: "Treat as febrile seizure without tests", ok: false, harm: 15, pit: "treat", why: "Misses a metabolic cause." },
          { t: "Phenobarbital and discharge", ok: false, harm: 20, pit: "treat", why: "Checking glucose alone misses hypocalcaemia." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment of nutritional rickets?", sec: "glance",
        teach: "Vitamin D3 by age × 12 weeks + calcium 500 mg/day. Vitamin D without calcium: poor healing — give both. No high-dose vitamin D: use combination tablets only for calcium; refer for vitamin D supply. STG 13.13–13.14: referral, sunlight, diet.",
        options: [
          { t: "Vitamin D3 (age-appropriate dose for 12 weeks) plus calcium 500 mg daily, referring for high-dose D3 if not stocked", ok: true, why: "Both are needed for healing.", ref: "rickets-child chapter" },
          { t: "Vitamin D alone", ok: false, harm: 15, pit: "treat", why: "Vitamin D alone gives poor healing." },
          { t: "Calcium 5,000 mg daily", ok: false, harm: 25, pit: "treat", why: "That is tenfold the 500 mg calcium dose." },
          { t: "Use many combination tablets to reach the vitamin D dose", ok: false, harm: 20, pit: "treat", why: "Gives far too much calcium; use them only for calcium." }
        ] },
      { type: "choose", tag: "Supply", q: "High-dose cholecalciferol isn't on the NEML.", sec: "scenarios",
        teach: "No high-dose vitamin D: use combination tablets only for calcium; refer for vitamin D supply. Check supply at referral hospitals.",
        options: [
          { t: "Use combination tablets for calcium only, refer for vitamin D, and flag the NEML gap", ok: true, why: "Avoids calcium overdose while getting proper vitamin D.", ref: "rickets-child chapter" },
          { t: "Skip vitamin D", ok: false, harm: 15, pit: "treat", why: "Without vitamin D, rickets won't heal." },
          { t: "Sunlight alone for established rickets", ok: false, harm: 10, pit: "treat", why: "Too slow and unreliable for treatment." },
          { t: "Adult capsules crushed without a dose check", ok: false, harm: 15, pit: "treat", why: "Crushing adult capsules risks dosing errors." }
        ] },
      { type: "choose", tag: "Prevent", q: "Prevention?", sec: "glance",
        teach: "400 IU/day in infants; sunlight; calcium-rich foods.",
        options: [
          { t: "Vitamin D 400 IU daily for infants, sunlight exposure and calcium-rich foods", ok: true, why: "These measures prevent rickets.", ref: "rickets-child chapter" },
          { t: "Vitamin D 4,000 IU daily for all infants", ok: false, harm: 20, pit: "prevent", why: "That is tenfold the 400 IU dose." },
          { t: "Keep infants wrapped indoors", ok: false, harm: 15, pit: "prevent", why: "Indoor wrapping is a key cause of rickets." },
          { t: "No prevention needed if breastfed", ok: false, harm: 15, pit: "prevent", why: "Breastfed infants need vitamin D." }
        ] }
    ],
    debrief: `<ul><li>Wide wrists, bowing, rosary; ALP high, phosphate low, wrist cupping.</li>
      <li><b>Check calcium in every infant seizure</b>.</li>
      <li>Treat: vitamin D3 × 12 weeks <b>plus calcium 500 mg/day</b>; NEML lacks high-dose D3 — refer; combination tablets for calcium only.</li>
      <li>Prevent: <b>400 IU/day</b> for infants, sunlight, calcium-rich foods.</li></ul>`
  });

  /* ===================== 5. Vitamin A ===================== */
  add({
    id: "hod-vitamin-a-measles-xerophthalmia-1-2-14-programme", chapter: "vitamin-a-eye", chapterTitle: "Vitamin A Deficiency & Xerophthalmia",
    title: "One dose for Bitot spots", teaser: "In a measles outbreak, children on your ward received no vitamin A. A malnourished boy with Bitot spots got a single dose and later developed corneal ulceration; another child's eyelids were forced open and the cornea ruptured; programme coverage of 6-monthly vitamin A has fallen; and the IMNCI booklet still advises a postpartum maternal dose.", specialty: "Paediatrics / Ophthalmology / Leadership", hue: 160, level: 3, diff: 5, band: 7,
    badge: "Day One, Day Two, Day Fourteen", diagnosis: "Vitamin A deficiency management failures",
    patient: "A paediatric ward and programme", setting: "District hospital",
    vitals: { "Measles without vitamin A": "most", "Single-dose treatment": "1 corneal ulcer", "Forced eyelids": "1 rupture", "6-monthly coverage": "falling" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "The cornea can melt within days." },
    objectives: [
      { t: "Recognise", stages: [3] },
      { t: "Treat correctly", stages: [4, 5] },
      { t: "Programme", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "dose", t: "Single dose, waiting for retinol or forcing the eye." },
      { id: "prog", t: "Missing measles cases or programme gaps." }
    ],
    intro: "<p><b>Measles without vitamin A</b>, single-dose treatment and a forced-open eye.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The corneal ulcer", a: "<b>SAM, Bitot spots; one dose of 200,000 IU; corneal ulcer at 2 weeks.</b>", k: "key", min: 1, why: "Give doses on day 1, 2 and 14.", sec: "pearls" },
        { t: "The ruptured cornea", a: "<b>Child crying; eyelids forced open with fingers.</b>", k: "key", min: 1, why: "Forcing the eyelids can rupture the cornea.", sec: "pearls" }
      ] },
      { type: "exam", q: "Measles ward.", hint: "Each step takes about 1 minute.", items: [
        { t: "Charts", a: "<b>Vitamin A not charted for measles cases.</b>", k: "key", min: 1, why: "Every child with measles gets vitamin A.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Programme coverage", tier: 1, tat: 60, a: "<b>6-monthly supplementation falling; MCH handbook entries missing.</b>", k: "key", why: "Prevention is the programme's job.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Earliest sign and staging?", sec: "glance",
        teach: "Earliest sign: night blindness (stumbles after dusk). XN → X1A conjunctival xerosis → X1B Bitot spots → X2 corneal xerosis → X3 ulcer/keratomalacia → XS scar. At risk: SAM, measles, persistent diarrhoea. Treat on clinical signs — don't wait for serum retinol.",
        options: [
          { t: "Night blindness first, then xerosis, Bitot spots and corneal changes — treat on clinical signs without waiting for retinol", ok: true, why: "The cornea can melt in days.", ref: "WHO; vitamin-a-eye chapter" },
          { t: "Wait for serum retinol", ok: false, harm: 20, pit: "dose", why: "The cornea can melt within days." },
          { t: "Only treat corneal ulcers", ok: false, harm: 20, pit: "dose", why: "Early signs need treatment too." },
          { t: "Night blindness is normal in children", ok: false, harm: 15, pit: "dose", why: "Night blindness is the earliest sign." }
        ] },
      { type: "choose", tag: "Dose", q: "A 2-year-old with Bitot spots.", sec: "glance",
        teach: "Treatment: under 6 months 50,000 IU; 6–12 months 100,000 IU; over 12 months 200,000 IU — on day 1, day 2 and day 14. Programme dose 2 weeks ago: still treat (treatment, not supplementation). Vomiting: give after antiemetic or repeat.",
        options: [
          { t: "200,000 IU on day 1, day 2 and day 14, even if a programme dose was given recently", ok: true, why: "Three doses prevent relapse.", ref: "WHO; vitamin-a-eye chapter" },
          { t: "200,000 IU once", ok: false, harm: 20, pit: "dose", why: "A single dose leads to relapse." },
          { t: "2,000,000 IU", ok: false, harm: 25, pit: "dose", why: "Tenfold the 200,000 IU dose." },
          { t: "Skip — he had a programme dose 2 weeks ago", ok: false, harm: 20, pit: "dose", why: "Signs need treatment doses." }
        ] },
      { type: "choose", tag: "Cornea", multi: true, q: "Cornea involved — select all.", sec: "glance",
        teach: "Emergency: vitamin A now, antibiotic eye drops, atropine, eye pad; examine gently — eye can rupture. Gentle examination with a retractor or helper.",
        options: [
          { t: "Vitamin A at once, antibiotic eye drops, atropine and an eye pad", ok: true, why: "An emergency that can save the eye.", ref: "vitamin-a-eye chapter" },
          { t: "Examine gently with a helper or retractor — never force the lids", ok: true, why: "Forcing can rupture the cornea.", ref: "vitamin-a-eye chapter" },
          { t: "Give vitamin A even if the family refuses an eye exam", ok: true, why: "The risk of blindness is too high to delay.", ref: "vitamin-a-eye chapter" },
          { t: "Force the eyelids open to see properly", ok: false, harm: 25, pit: "dose", why: "Caused the corneal rupture." }
        ] },
      { type: "choose", tag: "Measles", q: "Measles ward policy?", sec: "pearls",
        teach: "Missing measles cases: high mortality — vitamin A to every child with measles.",
        options: [
          { t: "Vitamin A treatment doses for every child with measles", ok: true, why: "Reduces measles deaths and blindness.", ref: "WHO; vitamin-a-eye chapter" },
          { t: "Only measles with eye signs", ok: false, harm: 20, pit: "prog", why: "Measles without vitamin A has high mortality." },
          { t: "No vitamin A in outbreaks to save stock", ok: false, harm: 20, pit: "prog", why: "Without vitamin A, measles deaths rise." },
          { t: "Antibiotics instead", ok: false, harm: 15, pit: "prog", why: "Vitamin A is the life-saving intervention." }
        ] },
      { type: "choose", tag: "Programme", q: "Programme and maternal dosing?", sec: "glance",
        teach: "Vitamin A every 6 months from 6 months (100,000 IU at 6–12 months; 200,000 IU from 12 months to 5 years), recorded in the MCH Handbook. IMNCI booklet advises 200,000 IU to the mother within 6 weeks postpartum — WHO no longer recommends this (flag). Pregnancy: no more than 10,000 IU daily.",
        options: [
          { t: "Restore 6-monthly supplementation from 6 months recorded in the MCH Handbook, and flag that WHO no longer recommends the booklet's postpartum maternal dose", ok: true, why: "Prevention works; outdated advice is raised, not followed silently.", ref: "WHO; Bhutan IMNCI" },
          { t: "High doses in pregnancy", ok: false, harm: 20, pit: "prog", why: "Fetal harm — no more than 10,000 IU daily." },
          { t: "Supplement only sick children", ok: false, harm: 15, pit: "prog", why: "Universal supplementation prevents deficiency." },
          { t: "Stop supplementation since deficiency is rare", ok: false, harm: 15, pit: "prog", why: "Coverage is falling, not deficiency." }
        ] }
    ],
    debrief: `<ul><li>Night blindness first; treat on <b>clinical signs</b>, not retinol.</li>
      <li>Treatment: <6 mo 50,000; 6–12 mo 100,000; >12 mo 200,000 IU on <b>days 1, 2 and 14</b>.</li>
      <li>Cornea: vitamin A now, antibiotic drops, atropine, pad; <b>never force the lids</b>.</li>
      <li>Every measles case gets vitamin A; 6-monthly programme; postpartum maternal dose flagged (WHO no longer advises).</li></ul>`
  });
})();
