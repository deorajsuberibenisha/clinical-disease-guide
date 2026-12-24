/* Calculators for batch N-135 (16 Dec 2026): bdcheck, cprdecision, griefchild, hspplan, psdscreen.
   Sources as named on each page: Merck Brain death/death by neurologic criteria (Jul 2026 — not in infants < 37 weeks; prerequisites known
   catastrophic cause, exclude CNS depressants/paralytics, metabolic/acid-base/electrolyte causes, hypothermia < 36 °C, MAP ≥ 75 / SBP ≥ 100;
   not if breathing, rousable, not comatose, brainstem reflexes present; wait ≥ 24 h after injury; examination — coma, absent cough/gag, corneal,
   pupillary, oculocephalic, caloric reflexes; apnoea test after 10 min 100% O2 with baseline PaCO2 35–45; ancillary EEG/perfusion if tests
   cannot be completed; at least one complete assessment, second recommended; children two exams 48 h apart in some places). BMA/Resuscitation
   Council UK/RCN joint guidance on CPR decisions via search (presumption for CPR without a recorded decision; DNACPR does not mean do not treat;
   discuss and record reasons; review; ReSPECT). Child bereavement resources via search (under 5 — death not understood as final, may expect
   return, self-blame; 5–9 begin to grasp finality; adolescents risk unresolved grief; regression; honesty, avoid euphemisms like 'sleeping';
   reassure not their fault; specialist support for some). Hemiplegic shoulder pain via search (Canadian stroke best practice — joint
   protection in flaccid stage; discourage slings after flaccid stage; botulinum toxin for spasticity-related pain; acupuncture; UK pathway —
   handling, support, pain relief). Post-stroke depression via search (1 in 3 in first year; FOCUS and AFFINITY — routine fluoxetine does not
   prevent depression or improve function; more falls/fractures). Marked: apnoea endpoints, screening tools, doses, Bhutan legal status (expert/
   local). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    bdcheck(el, U) {
      const items = [["cause", "Known catastrophic, irreversible brain injury (imaging)"], ["h24", "≥ 24 h since injury"], ["drugs", "Sedatives, paralytics, alcohol excluded / cleared"], ["metab", "Glucose, Na, acid-base, other metabolic causes corrected"], ["temp", "Core temperature > 36 °C"], ["bp", "MAP ≥ 75 / SBP ≥ 100 mmHg"], ["coma", "Coma: no response to voice, pain, visual stimuli"], ["pupil", "Pupils fixed, no light response"], ["corn", "No corneal reflexes"], ["oc", "No oculocephalic and no caloric (ice water) response"], ["gag", "No cough and gag reflexes"], ["apnoea", "Apnoea test positive (no breathing despite rising CO₂)"]];
      el.innerHTML = `<h4>Brain death (death by neurological criteria) checklist</h4>
<div class="row">${num("ga", "Gestational age at birth (weeks), if infant", "e.g. 40")}</div>
<div class="checks">${items.map(([k, t]) => chk(k, t)).join("")}${chk("breath", "Any spontaneous breathing / movement other than spinal reflexes")}${chk("anc", "Apnoea test could not be completed")}${chk("child", "Child")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [], ga = parseFloat(U.$("[data-k=ga]", el).value);
        if (ga > 0 && ga < 37) { out.innerHTML = ul(["Brain death cannot be determined in infants < 37 weeks (Merck)."]); return; }
        if (g("breath")) { out.innerHTML = ul(["<b>Do not proceed</b> — spontaneous breathing, arousal or intact brainstem reflexes exclude brain death (Merck)."]); return; }
        const pre = ["cause", "h24", "drugs", "metab", "temp", "bp"], exam = ["coma", "pupil", "corn", "oc", "gag"];
        const missP = pre.filter(k => !g(k)), missE = exam.filter(k => !g(k));
        L.push(missP.length ? `<b>Prerequisites not met</b> (${missP.length}) — correct/wait before examining: ${missP.map(k => items.find(i => i[0] === k)[1]).join("; ")} (Merck).` : "Prerequisites met (Merck).");
        if (!missP.length) L.push(missE.length ? `Examination incomplete — ${missE.length} reflex test(s) not yet confirmed absent (Merck).` : "All brainstem reflexes absent (Merck).");
        if (!missP.length && !missE.length) {
          if (g("apnoea")) L.push("<b>All criteria met — death by neurological criteria</b> (Merck). A second independent examination is recommended (Merck); in children some guidelines require 2 exams 48 h apart (Merck)." + (g("child") ? " <b>Child: arrange second exam.</b>" : ""));
          else if (g("anc")) L.push("Apnoea test not completed: ancillary test (EEG electrocerebral silence or absent cerebral blood flow) (Merck).");
          else L.push("Perform apnoea test: preoxygenate 100% for ≥ 10 min, baseline PaCO₂ 35–45; disconnect with O₂ via catheter; positive if no breathing with PaCO₂ ≥ 60 mmHg and ≥ 20 above baseline, pH < 7.30; stop if BP falls, desaturation or arrhythmia (Merck; endpoints expert).");
        }
        L.push("Only trained senior clinicians (intensivist, neurologist, neurosurgeon) should determine brain death; document time of death; follow national law (Merck; Bhutan legal framework — local).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    cprdecision(el, U) {
      el.innerHTML = `<h4>CPR / DNACPR decision support</h4>
<div class="row">${sel("cap", "Patient's capacity", [["yes", "Has capacity"], ["no", "Lacks capacity"]])}</div>
<div class="checks">${chk("futile", "CPR very unlikely to succeed (e.g. advanced cancer, end-stage organ failure, multi-organ failure)")}${chk("wish", "Patient does not want CPR")}${chk("wantcpr", "Patient/family want CPR despite low chance")}${chk("dying", "Expected to die within days")}${chk("rev", "Reversible cause of possible arrest (e.g. anaphylaxis, arrhythmia)")}${chk("family", "Family not yet involved")}${chk("record", "Decision documented with reasons")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], cap = v("cap") === "yes";
        L.push("Without a recorded decision, the presumption is in favour of attempting CPR (joint guidance via GMC summary).");
        if (g("rev")) L.push("Reversible cause present — CPR may be appropriate; treat the cause (expert).");
        if (g("wish") && cap) L.push("<b>A capacitous patient's refusal of CPR must be respected</b> — record a DNACPR decision (joint guidance; expert).");
        if (g("futile")) L.push(`CPR unlikely to succeed: clinicians may make a DNACPR decision, but should ${cap ? "explain it to the patient" : "explain it to the family/those close to the patient"} unless this would cause harm; the family cannot demand futile treatment (joint guidance structure via summary; expert).`);
        if (g("wantcpr") && g("futile")) L.push("Disagreement: explain honestly, offer a second opinion, involve senior/ethics advice; continue all other care (expert).");
        L.push("<b>DNACPR is not 'do not treat'</b> — antibiotics, fluids, oxygen, symptom control and ICU review continue as appropriate (Scottish policy via summary). Consider a wider emergency care plan (ReSPECT-style) (summary).");
        if (g("dying")) L.push("Last days of life: focus on comfort (see last-days-of-life).");
        if (g("family")) L.push("Involve the patient (if they wish) and family; record who was involved (MDU via summary).");
        L.push(g("record") ? "Recorded — review at intervals and when circumstances change (CQC via summary)." : "<b>Document</b> the decision, reasons, discussions and senior responsible doctor; communicate to all staff and on transfer (MDU/CQC via summary).");
        L.push("Bhutan: follow hospital policy; there is no national DNACPR form — use clear notes signed by the senior doctor (local).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    griefchild(el, U) {
      el.innerHTML = `<h4>Helping a grieving child</h4>
<div class="row">${num("age", "Child's age (years)", "e.g. 6")}${num("mo", "Months since the death", "e.g. 2")}${sel("who", "Who died", [["par", "Parent / main carer"], ["sib", "Sibling"], ["grand", "Grandparent / other"]])}</div>
<div class="checks">${chk("sudden", "Sudden, violent death or suicide")}${chk("blame", "Child thinks it was their fault")}${chk("reg", "Bedwetting, clinginess, baby talk")}${chk("school", "Falling school performance / school refusal")}${chk("sleep", "Nightmares, fear of sleeping")}${chk("self", "Self-harm, wish to join the dead person, substance use")}${chk("func", "Grief still intense and disabling > 6–12 months")}${chk("carer", "Surviving parent not coping / depressed")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], age = v("age"), mo = v("mo");
        if (!isNaN(age) && !(age >= 0 && age <= 19)) { out.innerHTML = ul(["Check age (0–19)."]); return; }
        if (g("self")) L.push("<b>Self-harm or wish to die — urgent mental health assessment today</b> (expert; see suicide-self-harm).");
        if (!isNaN(age)) L.push(age < 5 ? "Under 5: death is not understood as permanent — expects return; needs simple, repeated, honest words ('Her body stopped working; she cannot come back') (bereavement guides)." : age < 10 ? "5–9: starting to understand death is final; may feel guilty or fear others dying; literal thinking (guides)." : "10+ / adolescents: adult-like understanding; may hide feelings to protect others; risk of unresolved grief (guides).");
        L.push("Tell the truth in simple words; <b>avoid 'sleeping' or 'gone away'</b> (causes fear of sleep/travel) (guides). Let the child ask questions and join rituals if they wish (expert).");
        if (g("blame")) L.push("Reassure clearly and repeatedly that <b>nothing they did or said caused the death</b> (guides).");
        if (g("reg") || g("sleep")) L.push("Regression and sleep problems are common — routine, comfort, patience (guides).");
        if (g("school")) L.push("Inform the school; a named teacher for support (expert).");
        if (g("carer")) L.push("The child's wellbeing depends on the surviving carer — screen and support the parent (expert; see depression-adult).");
        if (g("sudden")) L.push("Traumatic death: watch for PTSD symptoms (intrusive memories, avoidance) — refer if present (expert; see ptsd-adult).");
        if (g("func") || (mo >= 12 && (g("school") || g("sleep")))) L.push("Persistent disabling grief > 6–12 months: specialist bereavement/child mental health support (guides; prolonged grief criteria expert).");
        else if (!g("self")) L.push("Most children cope with family and school support; some benefit from bereavement groups or play/drawing therapy (guides).");
        L.push("In Bhutan, involve family, lama and school; 49-day rituals can help children understand and say goodbye (local).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    hspplan(el, U) {
      el.innerHTML = `<h4>Painful shoulder after stroke</h4>
<div class="row">${sel("ph", "Arm tone", [["flac", "Flaccid (floppy) arm"], ["spas", "Spastic (stiff) arm"]])}${num("wk", "Weeks since stroke", "e.g. 6")}</div>
<div class="checks">${chk("sublux", "Gap under acromion (subluxation)")}${chk("pain", "Pain on movement / at night")}${chk("pulley", "Overhead pulley exercises being used")}${chk("pulled", "Patient lifted/moved by pulling the arm")}${chk("swell", "Hand swollen, hot, very painful to touch")}${chk("trauma", "Fall onto arm")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], ph = v("ph");
        L.push("Prevention is key: correct handling and positioning from day 1 — never pull on the weak arm; support it on a pillow/armrest when sitting (UK pathway; Canadian best practice).");
        if (g("pulled") || g("pulley")) L.push(`<b>Stop</b> ${g("pulled") ? "pulling the arm during transfers" : "overhead pulleys"} — they cause shoulder trauma (expert).`);
        if (ph === "flac") L.push(`Flaccid stage: joint protection, arm support (lap tray, armrest${g("sublux") ? "; supportive strapping/sling only for upright activities" : ""}) (Canadian best practice; strapping expert).`);
        else L.push("After the flaccid stage: discourage routine slings (reduced use, contracture) (Canadian best practice). Spasticity-related pain: stretching, positioning, <b>botulinum toxin</b> where available (Canadian best practice, strong).");
        if (g("pain")) L.push("Pain: regular paracetamol ± NSAID, gentle range-of-motion within pain-free range, heat; intra-articular steroid or suprascapular nerve block by specialist for persistent pain (expert).");
        if (g("swell")) L.push("<b>Swollen, hot, very painful hand</b> — complex regional pain syndrome (shoulder-hand syndrome): early physiotherapy, short oral prednisolone course often used (expert; see complex-regional-pain-syndrome).");
        if (g("trauma")) L.push("Fall onto the arm: X-ray to exclude fracture/dislocation (expert).");
        L.push("Acupuncture can be considered alongside rehabilitation (Canadian best practice).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    psdscreen(el, U) {
      el.innerHTML = `<h4>Depression after stroke</h4>
<div class="row">${num("phq", "PHQ-9 score (0–27), if done", "e.g. 12")}${num("wk", "Weeks since stroke", "e.g. 8")}</div>
<div class="checks">${chk("aph", "Aphasia / cannot complete questionnaire")}${chk("mood", "Low mood or loss of interest most days ≥ 2 weeks")}${chk("cry", "Sudden uncontrollable crying/laughing")}${chk("sui", "Thoughts of self-harm / death")}${chk("bleed", "On anticoagulant/antiplatelet, older, low sodium risk")}${chk("prevent", "Clinician wants fluoxetine 'to prevent depression / improve recovery'")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], phq = v("phq");
        if (!isNaN(phq) && !(phq >= 0 && phq <= 27)) { out.innerHTML = ul(["Check PHQ-9 (0–27)."]); return; }
        if (g("sui")) L.push("<b>Suicidal thoughts — urgent assessment</b>; stroke raises self-harm risk in later life (review; see suicide-self-harm).");
        L.push("About 1 in 3 people have depression in the first year after stroke — screen routinely (trial report).");
        if (g("aph")) L.push("Aphasia: use observer-rated or picture-based mood tools, family observation (expert).");
        if (!isNaN(phq)) L.push(`PHQ-9 ${phq}: ${phq >= 20 ? "severe" : phq >= 15 ? "moderately severe" : phq >= 10 ? "moderate" : phq >= 5 ? "mild" : "minimal"} (PHQ-9 bands — expert).`);
        const dep = g("mood") || phq >= 10;
        if (dep) L.push("Treat depression: psychological support and activity; antidepressant (sertraline or fluoxetine) if moderate–severe (expert).");
        if (g("cry")) L.push("Emotionalism (pathological crying/laughing) — explain; SSRIs reduce episodes (expert).");
        if (g("prevent")) L.push("<b>Do not give routine fluoxetine to prevent depression or improve recovery</b> — FOCUS/AFFINITY showed no functional benefit and more falls/fractures (trials).");
        if (g("bleed") && dep) L.push("SSRIs: higher bleeding risk with antithrombotics and hyponatraemia in older people — check sodium at 2–4 weeks (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
