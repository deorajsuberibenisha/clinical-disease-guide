/* Calculators for batch N-111 (14 Dec 2026): murmurchk, chestpainchild, syncopechild, toddlerdiarr, sleepchild.
   Sources as named on each page: AAFP 2022 Heart murmurs in children (seven S's; innocent murmurs 20–80% beyond infancy; Still's, pulmonary
   flow, venous hum; red flags — holosystolic/diastolic, grade ≥ 3, harsh, abnormal S2, upper left sternal border maximum, click, louder on
   standing; neonatal murmurs → echo/referral; no reflex ECG/CXR); RCH Melbourne chest pain guideline (cardiac ≤ 1%; risk factors; ECG/CXR
   only with risk factors; reassurance ± simple analgesia); RCH syncope guideline (15% before end of adolescence; autonomic most common;
   cardiac red flags — exercise, no prodrome, chest pain, palpitations, family history; ECG in all at least once; orthostatic criteria) and
   ACC/ED reviews (QTc thresholds via summary); Merck diarrhoea in children (toddler's diarrhoea — increase fat and fibre, reduce fluid
   especially fruit juice; chronic diarrhoea usually causes weight loss/failure to gain weight); Merck sleep problems and sleeping behaviours
   (routines, gradual withdrawal, sleep onset association; room-sharing without bed-sharing first 6 months; supine). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    murmurchk(el, U) {
      el.innerHTML = `<h4>Child with a murmur: innocent or refer? (AAFP 2022)</h4>
<div class="row">${num("age", "Age", "years, e.g. 4 (use 0.05 for 2 weeks)")}</div>
<div class="checks">${chk("dia", "Diastolic (not a venous hum) or holosystolic")}${chk("g3", "Grade ≥ 3 (thrill = grade 4)")}${chk("harsh", "Harsh quality")}${chk("s2", "Abnormal S2 (fixed split or single) or a click")}${chk("ulsb", "Loudest at upper left sternal border, or radiates to back/neck")}${chk("stand", "Louder on standing")}${chk("sx", "Poor feeding, sweating with feeds, poor weight gain, breathlessness, cyanosis, exercise intolerance, syncope")}${chk("fh", "Family history of congenital heart disease / sudden death, or a syndrome (e.g. Down)")}${chk("pulse", "Weak or delayed femoral pulses")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age"));
        if (v("age") !== "" && !(age >= 0 && age <= 18)) { out.innerHTML = ul(["Age must be 0–18 years."]); return; }
        const flags = ["dia", "g3", "harsh", "s2", "ulsb", "stand"].filter(g).length;
        if (g("pulse")) L.push("<b>Weak femoral pulses</b> — possible coarctation: urgent cardiology/echo (expert).");
        if (age >= 0 && age < 1 / 12 && v("age") !== "") L.push("<b>Neonatal murmur</b> — echocardiography or paediatric cardiology referral even if well (AAFP); check pre- and post-ductal SpO₂ (expert).");
        if (flags || g("sx") || g("fh") || g("pulse")) L.push(`<b>Possibly pathological</b> (${flags} murmur red flag${flags === 1 ? "" : "s"}${g("pulse") ? ", weak femorals" : ""}${g("sx") ? ", symptoms" : ""}${g("fh") ? ", family history/syndrome" : ""}) — refer for echocardiography (AAFP).`);
        else if (v("age") === "" || age >= 1 / 12) L.push("<b>Innocent murmur likely</b> — the seven S's: soft, systolic, small area, short, single (no click), sweet, sensitive to position. Common types: Still's (musical, 3–6 y), pulmonary flow (adolescents), venous hum (continuous, disappears lying down) (AAFP).");
        if (!flags && !g("sx") && !g("fh") && !g("pulse") && (v("age") === "" || age >= 1 / 12)) L.push("No routine ECG or chest X-ray — they misclassify murmurs; reassure; re-examine when well (innocent murmurs are louder with fever/anaemia) (AAFP).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    chestpainchild(el, U) {
      el.innerHTML = `<h4>Chest pain in a child: risk factors for serious cause (RCH Melbourne)</h4>
<div class="checks">${chk("exert", "Pain on exertion, or with dizziness/syncope/palpitations")}${chk("sev", "First-episode severe pain, or radiating to arm/back")}${chk("card", "Known heart disease, Kawasaki history, or family history of sudden cardiac death/arrhythmia/cardiomyopathy")}${chk("pe", "PE risk: immobility, recent surgery, central line, clotting disorder, oral contraceptive")}${chk("resp", "Fever, cough, pleuritic pain, haemoptysis, abnormal breath sounds")}${chk("gi", "Vomiting, dysphagia, food impaction, swallowed button battery/foreign body")}${chk("unwell", "Tachypnoea, hypoxia, abnormal pulse/BP, muffled heart sounds, altered consciousness")}${chk("repro", "Pain reproduced by pressing on the chest wall")}${chk("catch", "Brief sharp pain at rest, worse on inspiration, settles in seconds–minutes")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("unwell")) L.push("<b>Cardiorespiratory compromise</b> — resuscitate, senior help early (RCH).");
        if (g("exert") || g("sev") || g("card")) L.push("<b>Cardiac risk factors</b> — ECG; consider CXR, troponin; discuss with paediatrics/cardiology (myocarditis, pericarditis, arrhythmia, cardiomyopathy, coronary anomaly) (RCH).");
        if (g("pe")) L.push("PE risk factors — discuss imaging with a senior (RCH).");
        if (g("resp")) L.push("Respiratory cause likely (pneumonia, asthma, pneumothorax) — examine, CXR if indicated (RCH).");
        if (g("gi")) L.push("GI cause — oesophagitis, foreign body; <b>button battery</b> = emergency X-ray and removal (RCH).");
        const serious = g("unwell") || g("exert") || g("sev") || g("card") || g("pe") || g("resp") || g("gi");
        if (!serious) {
          L.push("<b>No risk factors</b> — serious cause very unlikely (cardiac ≤ 1%). No routine ECG, CXR or bloods (RCH).");
          if (g("repro")) L.push("Musculoskeletal/costochondritis: reassure, paracetamol/ibuprofen (RCH).");
          if (g("catch")) L.push("Precordial catch syndrome — benign; slow breaths through it (RCH; expert).");
          if (!g("repro") && !g("catch")) L.push("Consider anxiety, reflux, asthma; reassure and follow up with GP (RCH).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    syncopechild(el, U) {
      el.innerHTML = `<h4>Fainting child: reflex or cardiac? (RCH; reviews)</h4>
<div class="row">${num("qtc", "QTc on ECG (ms), if done", "e.g. 420")}</div>
<div class="checks">${chk("pro", "Prodrome: warm, light-headed, vision greying, nausea")}${chk("trig", "Trigger: prolonged standing, heat, hunger, blood/needles, pain, emotion")}${chk("exer", "During exercise (not just after) or while swimming")}${chk("supine", "While lying down, or with no warning")}${chk("palp", "Palpitations or chest pain before the faint")}${chk("fh", "Family: sudden death < 50 y, long QT, cardiomyopathy, unexplained drowning")}${chk("loud", "Startle trigger (alarm clock, loud noise)")}${chk("exam", "Abnormal heart examination or murmur")}${chk("sz", "Prolonged jerking, tongue biting, confusion > few minutes")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const q = parseFloat(v("qtc"));
        if (v("qtc") !== "" && !(q >= 250 && q <= 700)) { out.innerHTML = ul(["QTc must be 250–700 ms."]); return; }
        const red = ["exer", "supine", "palp", "fh", "loud", "exam"].filter(g);
        if (q >= 460) red.push("qtc");
        if (red.length) L.push(`<b>Cardiac red flag${red.length > 1 ? "s" : ""} present</b> — no driving/sport/swimming alone until assessed; ECG, echo, paediatric cardiology referral (RCH; ACC).` + (q >= 460 ? ` QTc ${q} ms ≥ 460 with syncope suggests long QT — cardiology urgently; avoid QT-prolonging drugs (review summary).` : ""));
        if (g("sz")) L.push("Features suggest seizure rather than syncope — see epilepsy-child; note brief jerks are common in faints (RCH).");
        if (!red.length && (g("pro") || g("trig"))) L.push("<b>Reflex (vasovagal) syncope likely</b> — most common cause; ~15% of children faint before adulthood (RCH).");
        if (!red.length) L.push("ECG once for every child with syncope (RCH). Measure lying and standing BP/HR: SBP drop > 20 or DBP > 10 = orthostatic; HR rise > 40 (> 30 adolescents) without hypotension = POTS (RCH).");
        if (!red.length && (g("pro") || g("trig"))) L.push("Advice: drink 1.5–2 L/day, add salt if not hypertensive, regular meals, avoid triggers; at warning signs sit/lie down, cross legs and tense muscles (expert).");
        L.push("Consider glucose, Hb (anaemia, heavy periods), pregnancy test in adolescents (RCH).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    toddlerdiarr(el, U) {
      el.innerHTML = `<h4>Chronic loose stools in a young child: toddler's diarrhoea or something else? (Merck)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 2")}${num("wk", "Duration (weeks)", "e.g. 6")}</div>
<div class="checks">${chk("grow", "Growing well (weight following centile)")}${chk("undig", "Undigested food (peas, carrots) in stool; stools worse later in the day")}${chk("juice", "Drinks lots of juice, sweet drinks or milk (> 500 mL/day)")}${chk("blood", "Blood in stool")}${chk("wtloss", "Weight loss / falling across centiles")}${chk("night", "Wakes at night to pass stool, or abdominal distension, pallor")}${chk("feed", "Started after introducing wheat (roti, bread) or after gastroenteritis")}${chk("parasite", "Smelly floating stools, bloating, or household with Giardia/worms")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), wk = parseFloat(v("wk"));
        if ((v("age") !== "" && !(age >= 0 && age <= 12)) || (v("wk") !== "" && !(wk >= 0 && wk <= 520))) { out.innerHTML = ul(["Check age (0–12 y) and duration."]); return; }
        if (v("wk") !== "" && wk < 2) { out.innerHTML = ul(["Under 2 weeks = acute diarrhoea — see ge-child (ORS, zinc) (Merck: chronic > 2 weeks)."]); return; }
        const red = g("blood") || g("wtloss") || g("night");
        if (red) L.push("<b>Red flags</b> (blood, weight loss, nocturnal stools, distension, pallor) — not toddler's diarrhoea: stool microscopy/culture, FBC, coeliac serology, refer (Merck; expert; see coeliac-malabsorption, ibd-child).");
        if (g("parasite")) L.push("Giardia/parasites: stool microscopy ×3; treat (see giardiasis) (expert).");
        if (g("feed") && !red) L.push("Coeliac disease or post-infective lactose intolerance possible — coeliac serology while on gluten; short lactose-free trial (expert).");
        if (!red && g("grow") && (age >= 0.5 && age <= 5)) L.push("<b>Toddler's diarrhoea (chronic nonspecific diarrhoea) likely</b> — well, thriving child 6 months–5 years (expert age range).");
        if (!red) L.push("Toddler's diarrhoea management: increase dietary fat and fibre, reduce fluid especially fruit juice and sweet drinks (Merck); 'four Fs': fat, fibre, fluid, fruit juice (expert). Usually resolves by school age.");
        if (!g("grow") && !red) L.push("Growth not documented — plot weight/height; chronic diarrhoea usually causes poor weight gain if organic (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    sleepchild(el, U) {
      el.innerHTML = `<h4>Infant and child sleep problems (Merck)</h4>
<div class="row">${num("age", "Age (months)", "e.g. 10")}${sel("prob", "Main problem", [["wake", "Frequent night waking"], ["settle", "Takes long to fall asleep / bedtime battles"], ["early", "Very late sleep onset (teenager)"], ["snore", "Loud snoring, pauses in breathing"], ["terror", "Screaming episodes 1–2 h after sleep, not remembered"]])}</div>
<div class="checks">${chk("assoc", "Falls asleep only while feeding, rocked or held")}${chk("bed", "Bed-sharing with an infant < 12 months (or on sofa)")}${chk("prone", "Infant put to sleep on tummy or side")}${chk("screen", "Screens, tea/cola, or long late-afternoon naps")}${chk("ill", "Illness, pain (ear, teeth), itching eczema, or reflux")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const m = parseFloat(v("age")), p = v("prob");
        if (v("age") !== "" && !(m >= 0 && m <= 216)) { out.innerHTML = ul(["Age must be 0–216 months."]); return; }
        if (g("prone")) L.push("<b>Safe sleep</b>: always on the back for every sleep (Merck; see brue-sids).");
        if (g("bed") && (v("age") === "" || m < 12)) L.push("<b>Bed-sharing</b> increases sudden unexpected infant death — room-share without bed-sharing for the first 6 months; never on a sofa, after alcohol, or with a smoker (Merck).");
        if (g("ill")) L.push("Treat underlying illness/pain/itch first (expert).");
        if (p === "snore") L.push("Snoring with apnoeas — obstructive sleep apnoea: see adenoid-snoring-child (expert).");
        else if (p === "terror") L.push("Night terrors — do not wake; keep safe; regular sleep schedule (see parasomnias-child).");
        else if (p === "early") L.push("Delayed sleep phase: move bedtime a few minutes earlier each night; fixed wake time; morning light; no screens 1 h before bed; short melatonin course if needed (Merck; screens expert).");
        else if (m > 0 && m < 6) L.push("Under 6 months night waking is normal — feeding needs; day–night rhythm usually by 4–6 months (Merck).");
        else {
          L.push("Consistent bedtime routine (bath, story, cuddle, same time) (Merck).");
          if (g("assoc") || p === "wake") L.push("Put down drowsy but awake so the child learns to fall asleep alone; children who self-settle resettle after normal night arousals (Merck). Gradually reduce contact (full hold → hand → sitting nearby → leaving) (Merck).");
          if (p === "settle") L.push("Limit-setting: calm return to bed; 'bedtime pass' for older children; avoid long late naps and overstimulation (Merck).");
        }
        if (g("screen")) L.push("Remove screens and caffeinated drinks (tea, cola) in the evening (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
