/* Calculators for batch N-122 (16 Dec 2026). Sources as named on each page. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    habitplan(el, U) {
      el.innerHTML = `<h4>Repetitive habit: severity and plan</h4>
<div class="row">${sel("type", "Main habit", [["nail", "Nail biting / picking"], ["lip", "Lip biting / cheek chewing"], ["thumb", "Thumb / finger sucking"]])}${num("age", "Age (years)", "e.g. 9")}</div>
<div class="checks">${chk("try", "Has tried to stop and cannot")}${chk("dist", "Distressed or teased")}${chk("blood", "Bleeding, infection or nail deformity")}${chk("teeth", "Dental problems (open bite, worn teeth)")}${chk("anx", "Anxiety, low mood, ADHD or tics")}${chk("auto", "Mostly automatic (reading, screens)")}${chk("self", "Intent to hurt self")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, t = U.$("[data-k=type]", el).value, L = [];
        const age = v("age");
        if (!isNaN(age) && !(age >= 0 && age <= 110)) { out.innerHTML = ul(["Check age (0–110)."]); return; }
        if (g("self")) { out.innerHTML = ul(["Intent to hurt self is <b>self-harm</b>, not a habit — risk assessment (see suicide and self-harm chapter) (expert)."]); return; }
        if (t === "thumb" && !isNaN(age) && age < 5 && !g("teeth")) { out.innerHTML = ul(["Thumb sucking under ~5 years is normal and usually stops on its own — ignore, praise not sucking (expert)."]); return; }
        const dis = g("try") && (g("dist") || g("blood") || g("teeth"));
        L.push(dis ? "<b>Meets features of a body-focused repetitive behaviour disorder</b>: repeated attempts to stop + distress/impairment (Merck)." : "Habit without distress or harm — reassure, redirect, keep nails short (expert).");
        if (dis || g("blood")) L.push("Habit reversal training (Merck): 1) awareness diary; 2) competing response — clench fists/hold an object 1 minute when the urge comes; 3) stimulus control — short nails, plasters/gloves, fidget item" + (t === "nail" ? ", bitter varnish" : "") + "; 4) family praise, no scolding (steps expert).");
        if (g("auto")) L.push("Automatic pattern: keep hands busy during screens/reading; visual reminders (expert).");
        if (g("blood")) L.push("Treat paronychia/infection; habit-tic nail deformity improves when picking stops (Merck; expert).");
        if (g("teeth")) L.push("Dental review (expert).");
        if (g("anx")) L.push("Treat comorbid anxiety/ADHD/tics; severe cases may consider SSRIs or N-acetylcysteine by analogy (Merck — no high-quality studies).");
        L.push("Review in 4–8 weeks (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    bullyrisk(el, U) {
      el.innerHTML = `<h4>Bullying: urgency and actions</h4>
<div class="row">${num("age", "Age (years)", "e.g. 13")}${num("wk", "How long (weeks)", "e.g. 6")}</div>
<div class="checks">${chk("rep", "Repeated by same child/group")}${chk("power", "Bully older, stronger, more popular, or a group")}${chk("online", "Online / phone")}${chk("sex", "Sexual comments or images shared")}${chk("inj", "Physical injury or threats of violence")}${chk("sh", "Self-harm or suicidal thoughts")}${chk("mood", "Low mood, anxiety or sleep problems")}${chk("school", "Missing school / grades falling")}${chk("somatic", "Recurrent stomach aches or headaches")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = v("age"), wk = v("wk");
        if (!isNaN(age) && !(age >= 3 && age <= 21)) { out.innerHTML = ul(["Check age (3–21)."]); return; }
        if (!isNaN(wk) && !(wk >= 0 && wk <= 520)) { out.innerHTML = ul(["Check weeks (0–520)."]); return; }
        const fits = g("rep") && g("power");
        L.push(fits ? "Fits <b>bullying</b> (deliberate, repeated harm with imbalance of power — WHO)." : "Ask more: bullying is repeated, deliberate harm with an imbalance of power (WHO).");
        if (g("sh")) L.push("<b>URGENT</b>: same-day suicide/self-harm risk assessment and safety plan; mental health referral (expert).");
        if (g("sex")) L.push("<b>Sexual images/comments</b>: safeguarding — protect the child, involve school leadership and police; do not forward images (expert).");
        if (g("inj")) L.push("Injury/threats: document, treat, safeguarding and school/police involvement (expert).");
        if (g("online")) L.push("Cyberbullying: save screenshots, block and report accounts, do not reply; tell school (expert).");
        if (g("mood") || g("school") || g("somatic")) L.push("Screen for depression/anxiety (e.g. PHQ-A); avoid over-investigating somatic symptoms; plan supported return to school (expert).");
        L.push("With the child's consent: involve parents and the school counsellor/principal for a whole-school plan; praise the child for telling; review in 2–4 weeks (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    arsenicchk(el, U) {
      el.innerHTML = `<h4>Arsenic: water level and clinical flags</h4>
<div class="row">${num("w", "Drinking-water arsenic (µg/L)", "e.g. 30")}${num("yrs", "Years drinking this water", "e.g. 8")}</div>
<div class="checks">${chk("pig", "Spotty dark/light skin pigmentation")}${chk("ker", "Thick, rough palms or soles")}${chk("ulcer", "Non-healing skin patch or ulcer")}${chk("neuro", "Numbness/tingling in hands and feet")}${chk("gi", "Sudden vomiting, abdominal pain, watery diarrhoea")}${chk("shock", "Low BP, collapse, palpitations or long QT")}${chk("haem", "Blood in urine or chronic cough")}${chk("preg", "Pregnant or child in household")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const w = v("w"), y = v("yrs");
        if (!isNaN(w) && !(w >= 0 && w <= 5000)) { out.innerHTML = ul(["Check arsenic level (0–5000 µg/L)."]); return; }
        if (!isNaN(y) && !(y >= 0 && y <= 100)) { out.innerHTML = ul(["Check years (0–100)."]); return; }
        if (g("gi") && g("shock")) L.push("<b>Possible acute arsenic poisoning</b>: resuscitate, IV fluids, ECG monitoring (QT), correct K⁺/Mg²⁺; contact poison centre for chelation (dimercaprol/DMPS) (WHO acute features; management expert).");
        else if (g("gi")) L.push("Acute GI symptoms: if arsenic exposure suspected — ECG, electrolytes, urine arsenic, poison centre (expert).");
        if (!isNaN(w)) L.push(w <= 10 ? `${w} µg/L — within the WHO provisional guideline (10 µg/L) (WHO).` : `${w} µg/L — <b>above the WHO guideline of 10 µg/L</b>${w > 50 ? " and above 50 µg/L national limits used in some South Asian countries (expert)" : ""}: switch to a safe source for drinking and cooking (WHO).`);
        const chronic = g("pig") || g("ker");
        if (chronic) L.push(`Skin signs of chronic arsenicosis${!isNaN(y) && y >= 5 ? " — consistent with ≥ 5 years' exposure (WHO)" : ""}: 24-h urine arsenic, safe water, keratolytics, skin cancer surveillance (WHO; tests expert).`);
        if (g("ulcer")) L.push("Non-healing patch/ulcer: biopsy — Bowen disease or skin cancer (WHO: skin cancer risk).");
        if (g("neuro")) L.push("Neuropathy: nerve conduction studies; urine arsenic (WHO: numbness/tingling; tests expert).");
        if (g("haem")) L.push("Haematuria/chronic cough: assess for bladder and lung cancer (WHO).");
        if (g("preg")) L.push("Pregnancy/children: priority for safe water — adverse pregnancy outcomes and impaired child cognition (WHO).");
        if (!L.length) L.push("Enter the water level or tick features.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    jetlagplan(el, U) {
      el.innerHTML = `<h4>Jet lag planner</h4>
<div class="row">${num("tz", "Time zones crossed (hours of difference)", "e.g. 5")}${sel("dir", "Direction", [["e", "Eastward (clock ahead)"], ["w", "Westward (clock behind)"]])}${num("days", "Days at destination", "e.g. 10")}${num("age", "Age (years)", "e.g. 30")}</div>
<div class="checks">${chk("ins", "Uses insulin or time-critical medicines")}${chk("child", "Travelling with a young child")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const tz = v("tz"), d = v("days"), age = v("age"), dir = U.$("[data-k=dir]", el).value;
        if (isNaN(tz)) { out.innerHTML = ul(["Enter time zones crossed."]); return; }
        if (!(tz >= 0 && tz <= 14)) { out.innerHTML = ul(["Time zones 0–14."]); return; }
        if (!isNaN(d) && !(d >= 0 && d <= 365)) { out.innerHTML = ul(["Check days (0–365)."]); return; }
        if (!isNaN(age) && !(age >= 0 && age <= 110)) { out.innerHTML = ul(["Check age (0–110)."]); return; }
        if (tz <= 2) { out.innerHTML = ul(["≤ 2 time zones: jet lag unlikely to be significant (Merck: > 2 zones)."]); return; }
        if (!isNaN(d) && d <= 3) { L.push("Short trip (≤ 3 days): consider staying on home time for sleep and meals (NHS)."); }
        else {
          const east = dir === "e", eff = tz > 8 ? (east ? "Over 8 zones east — treat as " + (24 - tz) + " h westward if easier (expert)." : "") : "";
          const rec = Math.ceil(tz / (east ? 1 : 1.5));
          L.push(`Expect about ${rec} day(s) to adjust (${east ? "~1 zone/day eastward" : "~1.5 zones/day westward"}, expert)${!isNaN(age) && age >= 60 ? "; older travellers may take longer (Merck)" : ""}. Eastward is harder (Merck).`);
          if (eff) L.push(eff);
          L.push(east ? "Before: go to bed and wake 1 h earlier each day for 2–3 days (Merck; NHS)." : "Before: go to bed and wake 1 h later each day for 2–3 days (Merck; NHS).");
          L.push(east ? "Arrival: seek bright morning daylight; avoid light in the late evening (sunglasses) (Merck light principle; timing expert)." : "Arrival: get afternoon/evening daylight; stay awake until local bedtime (expert).");
          L.push("Adopt local meal and sleep times at once; alarm in the morning; no long daytime naps; limit caffeine after midday and alcohol (NHS).");
          L.push("Optional: melatonin 0.5–5 mg at local bedtime for 2–5 nights may help (Merck), though NHS does not recommend it; short-acting hypnotic only for 1–3 nights if severe (Merck; NHS).");
        }
        if (g("ins")) L.push("Insulin/time-critical medicines: plan doses with your team — usually keep home timing in flight, then move to local time; check glucose more often (expert).");
        if (g("child")) L.push("Children: daylight, routine, gradual bedtime shift; avoid hypnotics/melatonin unless advised (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    earwaxplan(el, U) {
      el.innerHTML = `<h4>Earwax: is irrigation safe, and what next?</h4>
<div class="row">${num("days", "Days of softening drops used", "e.g. 5")}${num("age", "Age (years)", "e.g. 60")}</div>
<div class="checks">${chk("perf", "Known or past eardrum perforation")}${chk("grom", "Grommets or ear surgery (except healed simple grommets > 18 m)")}${chk("inf", "Ear pain, discharge or infection in past 6 weeks")}${chk("only", "Only hearing ear")}${chk("dm", "Diabetes or immunosuppression")}${chk("prev", "Previous irrigation problem")}${chk("coop", "Child or person unable to keep still")}${chk("fb", "Possible foreign body (bead, seed, insect)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const d = v("days"), age = v("age");
        if (!isNaN(d) && !(d >= 0 && d <= 60)) { out.innerHTML = ul(["Check days (0–60)."]); return; }
        if (!isNaN(age) && !(age >= 0 && age <= 110)) { out.innerHTML = ul(["Check age (0–110)."]); return; }
        if (g("fb")) L.push("Possible foreign body: do not irrigate organic material (beans/seeds swell) — manual removal/ENT (Merck).");
        const contra = g("perf") || g("inf");
        const caution = g("grom") || g("only") || g("dm") || g("prev") || g("coop");
        if (isNaN(d) || d < 3) L.push("Start softening: olive/almond oil 2–3 drops, ear facing up 5–10 min, 3–4 times daily for 3–5 days (NHS)" + (g("perf") ? " — but <b>no drops if perforated</b> (NHS)" : "") + ".");
        if (contra) L.push("<b>Do not irrigate</b>: known perforation or infection (Merck) — manual removal or microsuction by trained clinician/ENT.");
        else if (caution) L.push("Irrigation not advised (grommets/surgery, only hearing ear, diabetes/immunosuppression, previous problem or unable to keep still) — prefer microsuction or manual removal (expert; Merck notes manual can be safer).");
        else if (!isNaN(d) && d >= 3) L.push("Still blocked after softening: irrigation with body-temperature water (electronic irrigator) or manual removal (NHS; Merck). Stop if pain, dizziness or bleeding (expert).");
        L.push("Refer to ENT if removal fails or the drum cannot be seen (Merck). No cotton buds; no ear candles (NHS).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }

  });
})();
