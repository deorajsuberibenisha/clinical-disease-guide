/* Calculators for batch N-143 (22 Dec 2026): rtpsteps, adjcheck, griefcheck, bfcrs, nmscheck.
   Sources as named on each page: Amsterdam 2022 concussion consensus (6-step return to sport; steps 1–3 allow mild ≤ 2/10, &lt; 1 h symptom
   increase; 4–6 when symptom-free; &gt; 4 weeks persistent); ICD-11 adjustment disorder (1 month onset, 6 months); ICD-11/DSM-5-TR prolonged grief
   (≥ 6 / ≥ 12 months adults; 6 months children DSM); BFCRS 14 screening items (≥ 2 = positive screen); NMS reviews (StatPearls/AMBOSS; scoring
   expert). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    rtpsteps(el, U) {
      const S = ["1. Symptom-limited activity (daily activities)", "2. Aerobic exercise — light then moderate", "3. Individual sport-specific exercise", "4. Non-contact training drills", "5. Full-contact practice (after medical clearance)", "6. Return to sport"];
      el.innerHTML = `<h4>Graded return to sport</h4>
<div class="row">${sel("st", "Current step", S.map((s, i) => [String(i + 1), s]))}${num("days", "Days since injury", "e.g. 10")}${num("score", "Symptom increase with activity (0–10)", "e.g. 1")}</div>
<div class="checks">${chk("red", "Red flag (worsening headache, vomiting, weakness, seizure, confusion)")}${chk("sf", "Symptom-free at rest")}${chk("school", "Back to full school/work without symptoms")}${chk("clear", "Medical clearance obtained")}${chk("child", "Child/adolescent")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, st = parseInt(v("st"), 10), d = parseFloat(v("days")), sc = parseFloat(v("score")), L = [];
        if ((!isNaN(d) && (d < 0 || d > 3650)) || (!isNaN(sc) && (sc < 0 || sc > 10))) { out.innerHTML = ul(["Check values."]); return; }
        if (g("red")) { out.innerHTML = ul(["<b>Red flag</b>: stop — emergency assessment/CT."]); return; }
        if (!isNaN(d) && d < 2) L.push("First 24–48 h: relative rest, then light activity (Amsterdam 2022).");
        const mild = isNaN(sc) || sc <= 2;
        if (st <= 3) L.push(mild ? `Steps 1–3: mild (≤ 2/10) brief (&lt; 1 h) symptom rise is acceptable — progress to <b>${S[st] || S[5]}</b> after ≥ 24 h.` : "Symptoms rose &gt; 2/10: drop back to the previous step for 24 h.");
        else {
          if (!g("sf") || !g("school")) L.push("Steps 4–6 need: symptom-free and full return to learning/work. Go back to step 3.");
          else if (!mild || (!isNaN(sc) && sc > 0)) L.push("Any symptoms at steps 4–6: return to step 3 for 24 h.");
          else if (st === 4 && !g("clear")) L.push("Medical clearance needed before step 5 (full contact).");
          else L.push(st < 6 ? `Progress to <b>${S[st]}</b> after ≥ 24 h symptom-free.` : "Returned to sport — monitor.");
        }
        if (!isNaN(d) && d > 28) L.push("Symptoms &gt; 4 weeks: persistent post-concussion symptoms — multimodal assessment.");
        if (g("child")) L.push("Children: return to school first; use Child SCAT6; more conservative pace.");
        L.push("Average return to sport ~20 days; return to learn ~8 days.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    adjcheck(el, U) {
      el.innerHTML = `<h4>Adjustment disorder check</h4>
<div class="row">${num("wk", "Weeks from stressor to symptom onset", "e.g. 2")}${num("mo", "Months symptoms have lasted", "e.g. 2")}</div>
<div class="checks">${chk("pre", "Preoccupation (worry, rumination) with the stressor")}${chk("fail", "Failure to adapt — functioning impaired")}${chk("persist", "Stressor still ongoing")}${chk("dep", "Meets criteria for depression (PHQ-9 ≥ 10, 2+ weeks pervasive)")}${chk("ptsd", "Life-threatening trauma with flashbacks/avoidance")}${chk("bereav", "Reaction to a death, within cultural norms")}${chk("sui", "Suicidal thoughts")}${chk("alc", "Drinking more")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const n = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, wk = n("wk"), mo = n("mo"), L = [];
        if ((!isNaN(wk) && (wk < 0 || wk > 520)) || (!isNaN(mo) && (mo < 0 || mo > 240))) { out.innerHTML = ul(["Check values."]); return; }
        if (g("sui")) L.push("<b>Suicidal thoughts</b>: full risk assessment and safety plan today.");
        if (g("dep")) L.push("Depression criteria met: diagnose and treat depression (see depression-adult).");
        else if (g("ptsd")) L.push("Trauma features: assess for PTSD.");
        else if (g("bereav")) L.push("Normal bereavement is excluded from adjustment disorder — see grief-bereavement-adult.");
        else {
          const onset = isNaN(wk) || wk <= 4.3, core = g("pre") && g("fail");
          L.push(core && onset ? "Fits ICD-11 adjustment disorder (preoccupation + failure to adapt, onset ≤ 1 month)." : !onset ? "Onset &gt; 1 month after stressor: outside ICD-11 window (DSM-5 allows 3 months) — reconsider." : "Core features incomplete — may be normal stress reaction.");
          if (!isNaN(mo) && mo > 6 && !g("persist")) L.push("&gt; 6 months after the stressor ended: reconsider diagnosis (depression/anxiety).");
          L.push("Management: support, problem-solving, brief psychological therapy/self-help CBT; review in 2–4 weeks.");
        }
        if (g("alc")) L.push("Alcohol: brief intervention (AUDIT).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    griefcheck(el, U) {
      el.innerHTML = `<h4>Grief — expected or prolonged?</h4>
<div class="row">${num("mo", "Months since the death", "e.g. 8")}${sel("age", "Bereaved person", [["a", "Adult"], ["c", "Child/adolescent"]])}</div>
<div class="checks">${chk("yearn", "Persistent yearning / preoccupation with the deceased")}${chk("pain", "Intense emotional pain (sorrow, guilt, anger, denial, numbness)")}${chk("imp", "Significant impairment in daily life")}${chk("cult", "Beyond expected cultural/religious norms")}${chk("sui", "Wishes to die / suicidal thoughts")}${chk("dep", "Pervasive low mood and worthlessness beyond the loss")}${chk("trau", "Traumatic/violent death with intrusive images")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, mo = parseFloat(U.$("[data-k=mo]", el).value), child = U.$("[data-k=age]", el).value === "c", L = [];
        if (!isNaN(mo) && (mo < 0 || mo > 600)) { out.innerHTML = ul(["Check value."]); return; }
        if (g("sui")) L.push("<b>Suicidal thoughts</b>: risk assessment today.");
        const core = g("yearn") && g("pain") && g("imp") && g("cult");
        if (isNaN(mo)) L.push("Enter months since the death.");
        else if (core && mo >= 12) L.push("Meets ICD-11 (≥ 6 mo) and DSM-5-TR (≥ 12 mo) timing — <b>prolonged grief disorder likely</b>: grief-focused therapy.");
        else if (core && mo >= 6) L.push(child ? "≥ 6 months in a child: meets ICD-11 and DSM-5-TR (children) timing — PGD likely." : "≥ 6 months: meets ICD-11 timing (DSM-5-TR needs 12 months in adults) — possible PGD; refer for assessment.");
        else if (core) L.push("&lt; 6 months: intense grief can still be normal — support and review.");
        else L.push("Features of expected grief: compassionate support, rituals, practical help; review.");
        if (g("dep")) L.push("Depression features: assess and treat depression.");
        if (g("trau")) L.push("Traumatic death: screen for PTSD.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    bfcrs(el, U) {
      const items = [["exc", "Excitement (purposeless hyperactivity)"], ["imm", "Immobility / stupor"], ["mut", "Mutism"], ["sta", "Staring"], ["pos", "Posturing / catalepsy"], ["gri", "Grimacing"], ["ech", "Echopraxia / echolalia"], ["ste", "Stereotypy"], ["man", "Mannerisms"], ["ver", "Verbigeration"], ["rig", "Rigidity"], ["neg", "Negativism"], ["wax", "Waxy flexibility"], ["wit", "Withdrawal (refuses food/drink)"]];
      el.innerHTML = `<h4>Bush-Francis screening (14 items)</h4>
<div class="checks">${items.map(([k, t]) => chk(k, t)).join("")}</div>
<div class="checks">${chk("fev", "Fever / autonomic instability")}${chk("ap", "On antipsychotic")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, n = items.filter(([k]) => g(k)).length, L = [`Screening items present: <b>${n}/14</b>.`];
        L.push(n >= 2 ? "<b>Positive screen</b> (≥ 2): catatonia likely — full BFCRS severity rating, lorazepam challenge 1–2 mg, medical work-up." : "Negative screen (&lt; 2 items).");
        if (n >= 2 && g("fev")) L.push("<b>Malignant catatonia / NMS</b> possible: ICU, stop antipsychotics, lorazepam; ECT if no response in 48–72 h (BAP 2023).");
        else if (n >= 2 && g("ap")) L.push("On antipsychotic: consider withholding (NMS risk) and check CK.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    nmscheck(el, U) {
      el.innerHTML = `<h4>NMS assessment</h4>
<div class="row">${num("t", "Temperature (°C)", "e.g. 39.2")}${num("ck", "CK (U/L)", "e.g. 4000")}</div>
<div class="checks">${chk("drug", "Dopamine antagonist in last 72 h / dopaminergic drug stopped")}${chk("rig", "Generalised 'lead-pipe' rigidity")}${chk("ms", "Altered mental state")}${chk("aut", "Labile BP, tachycardia, sweating")}${chk("clon", "Clonus / hyperreflexia / myoclonus")}${chk("ssri", "Serotonergic drug")}${chk("anaes", "During/after anaesthesia (volatile/suxamethonium)")}${chk("inf", "Infection found / meningism")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const n = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, t = n("t"), ck = n("ck"), L = [];
        if ((!isNaN(t) && (t < 33 || t > 44)) || (!isNaN(ck) && (ck < 0 || ck > 1000000))) { out.innerHTML = ul(["Check values."]); return; }
        const fever = !isNaN(t) && t > 38, ckHigh = !isNaN(ck) && ck > 1000;
        const feat = [g("drug"), fever, g("rig"), g("ms"), g("aut"), ckHigh].filter(Boolean).length;
        if (g("anaes")) L.push("Peri-anaesthetic: <b>malignant hyperthermia</b> — dantrolene (see malignant-hyperthermia).");
        if (g("clon") && g("ssri")) L.push("Clonus + serotonergic drug: <b>serotonin syndrome</b> more likely (Hunter criteria).");
        if (g("inf")) L.push("Infection/meningism: exclude CNS infection (LP/CT).");
        L.push(feat >= 5 && g("drug") ? `<b>NMS likely</b> (${feat}/6 core features).` : feat >= 3 && g("drug") ? `Possible NMS (${feat}/6) — treat as NMS while investigating.` : `NMS less likely (${feat}/6 features entered).`);
        if (feat >= 3 && g("drug")) {
          L.push("Stop all dopamine antagonists (restart dopaminergic drug if withdrawal); cooling, IV fluids, ICU/HDU.");
          L.push("Lorazepam for agitation/rigidity; moderate–severe: bromocriptine 2.5 mg 8-hourly and/or dantrolene 1–2.5 mg/kg IV (expert; avoid dantrolene with calcium channel blockers).");
          if (ckHigh) L.push("CK high: rhabdomyolysis — fluids aiming urine output ≥ 1–2 mL/kg/h, check K and creatinine.");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }

  });
})();
