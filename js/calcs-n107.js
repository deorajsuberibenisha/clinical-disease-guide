/* Calculators for batch N-107 (14 Dec 2026): wetcough, behavplan, childmood, feedplan, gaitvar.
   Sources as named on each page: Merck cough in children (acute < 4 weeks, chronic > 4 weeks; CXR; foreign body; TB) + KAAACI 2018 chronic
   cough guideline citing ACCP 2017 (2 weeks of antibiotics for chronic wet cough, further 2 weeks if persists); Merck behavioural problems
   (time-out, praise, consistent limits), temper tantrums, ODD; Merck depressive and anxiety disorders in children (CBT, SSRI with
   monitoring, family/school); Merck eating behaviour in children (growth on WHO charts, no force-feeding); Merck femoral/tibial torsion,
   genu varum/valgum (physiological ranges, Blount, rickets). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    wetcough(el, U) {
      el.innerHTML = `<h4>Child with a cough lasting more than 4 weeks (Merck; ACCP 2017 via KAAACI 2018)</h4>
<div class="row">${num("wks", "Weeks of cough", "e.g. 6")}${num("age", "Age (years)", "e.g. 3")}${num("wt", "Weight (kg)", "e.g. 14")}${sel("type", "Cough sounds", [["wet", "Wet / productive"], ["dry", "Dry"]])}</div>
<div class="checks">${chk("choke", "Started suddenly with choking")}${chk("tb", "TB contact, weight loss, night sweats, fever")}${chk("club", "Clubbing, poor growth, coloured sputum daily")}${chk("whoop", "Paroxysms with whoop or vomiting")}${chk("wheeze", "Wheeze, worse at night/exercise, atopy")}${chk("feed", "Cough with feeds / since birth")}${chk("abx2", "Already had 2 weeks of antibiotics, still wet")}${chk("smoke", "Smoke at home (tobacco, wood fire)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const w = parseFloat(v("wks")), age = parseFloat(v("age")), wt = parseFloat(v("wt"));
        if ((v("wks") !== "" && !(w >= 0 && w <= 520)) || (v("age") !== "" && !(age >= 0 && age <= 18)) || (v("wt") !== "" && !(wt >= 2 && wt <= 100))) { out.innerHTML = ul(["Check values: weeks 0–520, age 0–18, weight 2–100 kg."]); return; }
        if (w > 0 && w < 4) { L.push("Under 4 weeks = acute cough — usually viral; see urti/pneumonia pages (Merck)."); out.innerHTML = ul(L); return; }
        const pointers = ["choke", "tb", "club", "whoop", "feed"].filter(g);
        if (g("choke")) L.push("<b>Possible inhaled foreign body</b> — inspiratory/expiratory chest X-ray; bronchoscopy referral (Merck).");
        if (g("tb")) L.push("TB risk — chest X-ray, tuberculin test/IGRA, sputum/gastric aspirate GeneXpert (Merck; see tb-child).");
        if (g("club")) L.push("Clubbing/poor growth/daily sputum — bronchiectasis, cystic fibrosis, immunodeficiency: chest X-ray, refer (Merck; see bronchiectasis-adult, cystic-fibrosis).");
        if (g("whoop")) L.push("Paroxysmal cough — pertussis (see pertussis).");
        if (g("feed")) L.push("Cough with feeds or since birth — aspiration, tracheo-oesophageal fistula, reflux: refer (expert).");
        L.push("Chest X-ray for most children with chronic cough (Merck).");
        if (v("type") === "wet" && !pointers.length) {
          if (!g("abx2")) {
            const dose = wt > 0 ? ` (≈ ${Math.round(wt * 22.5)} mg amoxicillin component twice daily for ${wt} kg)` : "";
            L.push(`<b>Chronic wet cough without pointers = likely protracted bacterial bronchitis</b>: co-amoxiclav 22.5 mg/kg twice daily${dose} for 2 weeks (ACCP 2017 via KAAACI 2018; dose expert).`);
          } else L.push("Still wet after 2 weeks: give a further 2 weeks; if it persists after 4 weeks → refer for bronchiectasis work-up (CT, sweat test, immunology) (ACCP 2017 via KAAACI 2018).");
        }
        if (v("type") === "dry" && !pointers.length) L.push(g("wheeze") ? "Dry cough with wheeze/atopy — asthma likely; trial of inhaled steroid for a set period and review (KAAACI 2018; see asthma-child)." : "Dry non-specific cough: watchful waiting, remove smoke; time-limited inhaled steroid trial if asthma suspected; avoid antihistamines and cough syrups (KAAACI 2018).");
        if (g("smoke")) L.push("Smoke exposure prolongs cough — no smoking indoors, chimney/stove for wood fires (expert; local).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    behavplan(el, U) {
      el.innerHTML = `<h4>Tantrums and difficult behaviour in young children: normal or not? (Merck)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 3")}${sel("freq", "How often", [["0", "Few times a week or less"], ["1", "Daily"], ["2", "Many times a day"]])}</div>
<div class="checks">${chk("harm", "Hurts self or others, destroys things")}${chk("long", "Tantrums last > 15 minutes or happen at school/with others too")}${chk("defy", "Angry, argues, defies rules, spiteful for ≥ 6 months")}${chk("inatt", "Inattentive, hyperactive, impulsive in all settings")}${chk("dev", "Speech or developmental delay, poor social interaction")}${chk("home", "Stress at home: conflict, violence, alcohol, new sibling")}${chk("hit", "Parents use beating or shouting")}${chk("sleep", "Snoring, poor sleep, hunger at tantrum times")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), fr = +v("freq");
        if (v("age") !== "" && !(age >= 0 && age <= 18)) { out.innerHTML = ul(["Age must be 0–18."]); return; }
        const red = ["harm", "long", "defy", "inatt", "dev"].filter(g);
        if (age >= 1 && age <= 4 && !red.length && fr < 2) L.push("<b>Normal developmental tantrums</b> — commonest at 2–4 years, infrequent after 5 (Merck).");
        if (age > 5 && fr >= 1) L.push("Frequent tantrums after age 5 may persist — assess further (Merck).");
        if (g("defy")) L.push("Pattern ≥ 6 months of anger, arguing, defiance, spite → oppositional defiant disorder possible; often with ADHD — treating ADHD may resolve it (Merck).");
        if (g("inatt")) L.push("Screen for ADHD (see adhd-autism-child).");
        if (g("dev")) L.push("Developmental or speech delay/autism — frustration drives behaviour; developmental assessment (see devdelay-child, adhd-autism-child).");
        if (g("harm")) L.push("Aggression causing harm — referral to child mental health; safety planning (expert).");
        if (g("home")) L.push("Family stress, violence or alcohol at home drive behaviour — address and check child safety (see child-abuse, intimate-partner-violence).");
        if (g("sleep")) L.push("Treat triggers: tiredness, hunger, illness; snoring → see adenoid-snoring-child.");
        L.push("<b>Positive parenting</b> (Merck): consistent rules and routines; praise good behaviour immediately and specifically; ignore minor attention-seeking; keep the child safe during a tantrum and stay calm; brief time-out (about 1 minute per year of age) in a boring, not scary place, then praise the next good behaviour.");
        if (g("hit")) L.push("Beating and shouting worsen behaviour and harm development — teach alternatives (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    childmood(el, U) {
      el.innerHTML = `<h4>Anxiety or depression in a child or adolescent (Merck)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 13")}${sel("dur", "Duration", [["s", "< 2 weeks"], ["m", "2 weeks – 6 months"], ["l", "> 6 months"]])}</div>
<div class="checks">${chk("sad", "Sad or irritable mood most days")}${chk("anh", "Lost interest in play, friends, school")}${chk("veg", "Sleep/appetite change, tiredness, poor concentration")}${chk("worry", "Excessive worry, fears, panic, avoids school or people")}${chk("sep", "Severe distress on separation from parent")}${chk("som", "Repeated stomach aches/headaches with normal exam")}${chk("func", "Falling grades, school refusal, withdrawal")}${chk("sui", "Talk of death, self-harm, suicidal thoughts")}${chk("abuse", "Bullying, abuse, loss, family conflict")}${chk("subst", "Alcohol, cannabis or other drugs")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), dur = v("dur");
        if (v("age") !== "" && !(age >= 3 && age <= 18)) { out.innerHTML = ul(["Use age 3–18."]); return; }
        if (g("sui")) L.push("<b>Suicidal thoughts or self-harm — assess risk today</b> (ASQ questions), safety plan, remove means; urgent child mental health review (see suicide-self-harm).");
        const dep = (g("sad") || g("anh")) && dur !== "s" && (g("veg") || g("func"));
        const anx = (g("worry") || g("sep") || g("som")) && (g("func") || dur === "l");
        if (dep) L.push("<b>Depressive disorder likely</b> (≥ 2 weeks of low/irritable mood or loss of interest with functional impact) (Merck).");
        if (anx) L.push("<b>Anxiety disorder likely</b>" + (g("sep") ? " — separation anxiety" : "") + (g("som") ? "; somatic complaints (especially abdominal pain) are often anxiety" : "") + " (Merck).");
        if (!dep && !anx && !g("sui")) L.push("Does not meet the pattern now — support, watchful waiting, review in 2–4 weeks (expert).");
        if (dep || anx) {
          L.push("First line: psychological therapy (CBT; for anxiety, gradual exposure), with family and school involvement and educational support (Merck).");
          L.push(`Moderate–severe or not improving: SSRI — fluoxetine ${age >= 12 ? "10 mg daily, increase to 20 mg after 1–2 weeks" : "5–10 mg daily"} (dose expert), combined with therapy; warn about and monitor for suicidal thoughts weekly in the first month (Merck).`);
        }
        if (g("abuse")) L.push("Address bullying, abuse or loss; check child protection (see child-abuse).");
        if (g("subst")) L.push("Substance use worsens mood and interacts with SSRIs (cannabis raises SSRI levels) (Merck; see cannabis-use).");
        if (g("func")) L.push("School refusal: plan an early, gradual return to school with teachers — staying home maintains anxiety (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    feedplan(el, U) {
      el.innerHTML = `<h4>'My child won't eat': fussy eating or a real problem? (Merck)</h4>
<div class="row">${num("age", "Age (months)", "e.g. 24")}${sel("grow", "Growth on WHO chart", [["ok", "Following own centile line"], ["flat", "Flattening / crossing down 2 centile lines"], ["low", "Weight-for-height < −2 SD or MUAC < 12.5 cm"]])}</div>
<div class="checks">${chk("few", "Eats only a few foods / refuses new foods")}${chk("milk", "Drinks lots of milk or juice, snacks between meals")}${chk("force", "Family force-feeds, chases with food, uses screen while eating")}${chk("gag", "Gags, chokes, coughs with food, painful swallowing")}${chk("vomit", "Vomiting, diarrhoea, blood in stool")}${chk("dev", "Developmental delay, cerebral palsy, autism")}${chk("pale", "Pale, eats soil/ice (pica)")}${chk("ill", "Chronic illness (heart, TB, HIV)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), gr = v("grow");
        if (v("age") !== "" && !(age >= 0 && age <= 216)) { out.innerHTML = ul(["Age must be 0–216 months."]); return; }
        if (gr === "low") L.push("<b>Acute malnutrition</b> — assess for SAM/MAM and complications; manage per protocol (see sam-child).");
        if (gr === "flat") L.push("<b>Faltering growth</b> — not just fussy eating: full history, examination, Hb, urine, stool; consider TB, HIV, coeliac (see ftt-child).");
        if (g("gag") || g("dev")) L.push("Swallowing difficulty or neurodisability — risk of aspiration and malnutrition; refer for feeding/swallow assessment (expert; see cerebral-palsy).");
        if (g("vomit")) L.push("GI symptoms — consider cow's milk allergy, infection, coeliac (see cows-milk-allergy).");
        if (g("pale")) L.push("Pallor/pica — check Hb for iron deficiency; too much milk is a common cause (see anaemia-child).");
        if (g("ill")) L.push("Chronic illness — involve the treating team; nutrition support.");
        if (gr === "ok" && !g("gag") && !g("vomit")) L.push("<b>Growing well = normal fussy/picky eating</b> — reassure; most eating behaviour problems do not affect growth (Merck).");
        if (g("milk")) L.push(`Limit milk to about ${age >= 12 ? "400–500 mL" : "age-appropriate breastfeeding/formula"} a day and stop juice/snacks between meals so the child is hungry at mealtimes (expert).`);
        L.push("Mealtime advice (Merck): no force-feeding or coercion; family meals at regular times; small portions; offer new foods repeatedly (10–15 tries) alongside liked foods; child decides how much; no screens; end the meal after 20–30 min.");
        if (g("force")) L.push("Force-feeding increases refusal and negative feelings about food (Merck).");
        if (age >= 6 && age <= 24) L.push("6–24 months: continue breastfeeding; 2–4 meals plus snacks of thick, varied family foods including egg, meat, pulses, vegetables (WHO IYCF; expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    gaitvar(el, U) {
      el.innerHTML = `<h4>In-toeing, bow legs, knock knees, toe walking: normal variant or refer? (Merck)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 2")}${sel("prob", "Main concern", [["in", "In-toeing"], ["bow", "Bow legs (genu varum)"], ["knock", "Knock knees (genu valgum)"], ["toe", "Toe walking"], ["flat", "Flat feet"]])}</div>
<div class="checks">${chk("asym", "One side only / asymmetric")}${chk("pain", "Pain, limp, or stiffness")}${chk("worse", "Getting worse with time")}${chk("short", "Short stature or below 3rd centile")}${chk("rick", "Wide wrists, rickety rosary, poor sunlight/diet")}${chk("neuro", "Delayed walking, weakness, tight calves, falls, poor hand use")}${chk("severe", "Severe: > 6 cm between knees or ankles, trips often")}${chk("obese", "Overweight")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), p = v("prob");
        if (v("age") !== "" && !(age >= 0 && age <= 18)) { out.innerHTML = ul(["Age must be 0–18."]); return; }
        const red = ["asym", "pain", "worse", "short", "rick", "neuro", "severe"].filter(g);
        if (red.length) L.push(`<b>Red flags (${red.length})</b> — not a simple variant: examine hips, spine, neurology; X-ray if angular deformity; refer to paediatrics/orthopaedics (Merck; expert).`);
        if (g("rick")) L.push("Rickets — check calcium, phosphate, ALP, vitamin D; treat (see rickets-child).");
        if (g("neuro")) L.push("Neurological signs — cerebral palsy, muscular dystrophy (CK in boys) (see cerebral-palsy, neuromuscular-child).");
        if (p === "in") L.push(age < 2 ? "In-toeing under 2: metatarsus adductus or internal tibial torsion — most resolve; tibial torsion usually by ~5 years (Merck)." : age <= 8 ? "In-toeing 3–8 years: usually femoral anteversion (knees point in, W-sitting) — improves with growth; no shoes, splints or braces needed (Merck)." : "In-toeing after 8–10 with tripping or knee pain: orthopaedic review (rarely surgery) (Merck).");
        if (p === "bow") L.push(age <= 2 && !red.length ? "Bow legs are physiological up to about 2 years (varus at birth → neutral by ~2) — reassure (Merck)." : "Bow legs persisting after 2–3 years or worsening: exclude rickets and Blount disease (X-ray: medial tibial 'beaking'); Blount is linked with overweight (Merck).");
        if (p === "knock") L.push(age >= 2 && age <= 7 && !red.length ? "Knock knees are physiological at 3–7 years and straighten by adolescence — reassure (Merck; age range expert)." : "Knock knees outside 2–7 years, severe or asymmetric — X-ray and refer (expert).");
        if (p === "toe") L.push(age < 3 && !red.length ? "Toe walking under 3 years can be normal if the child can stand flat — review (expert)." : "Persistent toe walking after 3: check calf tightness, neurology, autism/developmental delay, CK in boys; physiotherapy stretches, refer if tight or neuro signs (expert).");
        if (p === "flat") L.push("Flexible flat feet (arch appears on tiptoe) are normal in children — see flat-feet.");
        if (g("obese")) L.push("Overweight worsens knock knees and Blount disease — weight management (see obesity-child).");
        if (!red.length) L.push("Reassure parents; avoid special shoes and braces for normal variants; review in 6–12 months with photographs (Merck; expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
