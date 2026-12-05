/* New-disease batch N-23 calculators (4 Dec 2026, scheduled run). File: js/calcs-n23.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  /* strokerehab: Merck Stroke rehabilitation (Dec 2025); NICE NG236 (2023) */
  strokerehab(el, U) {
    el.innerHTML = `<h4>Stroke rehabilitation: what to do at this stage</h4><div class="row"><label>Days since stroke<input type="number" data-k="d" placeholder="e.g. 3"></label><label>Wrist extension (°)<input type="number" data-k="we" placeholder="e.g. 25"></label><label>Finger extension (°)<input type="number" data-k="fe" placeholder="e.g. 10"></label></div><div class="checks" style="margin-top:8px">${chk("stab", "Medically stable, fully conscious, deficit not progressing")}${chk("flac", "Arm flaccid")}${chk("spas", "Spasticity / clenched hand")}${chk("stand", "Can stand from sitting")}${chk("hemi", "Hemianopia")}${chk("lang", "Speech/communication problem")}${chk("fall", "Falls or near-falls")}${chk("home", "Going home soon")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), d = n("d"), out = U.$(".out", el), L = [];
      L.push("Always: pressure-injury prevention and positioning (even before medically stable).");
      if (!c("stab")) L.push("Not yet stable: positioning, passive ROM, pressure care only; reassess daily.");
      else {
        L.push(`Stable: sit up${d > 0 && d <= 2 ? " now (usually ≤48 h)" : ""}; practise bed mobility, turning, sitting, transfers; therapy at least 5 days/week (NICE target ≥3 h/day).`);
        if (c("stand")) L.push("Standing achieved → parallel bars (feet &gt;15 cm apart) → cane/walker; aim for a safe gait, not a perfect one. Stairs: good leg up, bad leg down.");
      }
      if (c("flac")) L.push("Flaccid arm: 1–2 pillows under it, sling when upright; passive ROM of every joint 3–4×/day; never pull on the weak arm.");
      if (c("spas")) L.push("Spasticity: stretching several times daily, night splint, heat/cold; baclofen or tizanidine; botulinum toxin for focal spasticity.");
      const we = n("we"), fe = n("fe");
      if (g("we").value !== "" && g("fe").value !== "") L.push(we >= 20 && fe >= 10 ? "Meets NICE criteria for constraint-induced movement therapy (≥20° wrist, ≥10° finger extension)." : "Does not meet CIMT criteria yet — mirror therapy as an adjunct; repeat assessment.");
      if (c("hemi")) L.push("Hemianopia: teach head-turning to the blind side; approach and place objects on the good side.");
      if (c("lang")) L.push("Speech and language therapy; communication screen within 72 h; check hearing within 6 weeks.");
      if (c("fall")) L.push("Falls: strengthen trunk/legs, lean affected side to rail, rubber-soled shoes with heels ≤2 cm, check orthostatic BP.");
      if (c("home")) L.push("Before discharge: OT home check (grab bars, bath bench), train carers in transfers/ROM; specialist follow-up within 72 h.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* scirehab: Merck Spinal trauma (Jan 2026), Rehabilitation for other disorders (Dec 2025) */
  scirehab(el, U) {
    el.innerHTML = `<h4>Spinal cord injury: daily care and red flags</h4><div class="row">${sel("lvl", "Injury level", [["c3", "C3 or above"], ["c4", "C4–C5"], ["c6", "C6–T5"], ["t6", "T6–T12"], ["l", "Lumbar / conus / cauda equina"]])}${sel("cmp", "Completeness", [["c", "Complete"], ["i", "Incomplete"]])}</div><div class="checks" style="margin-top:8px">${chk("turn", "Turned every 2 hours")}${chk("skin", "Red/broken skin over sacrum, heels or hips")}${chk("cath", "Bladder emptying by intermittent catheter")}${chk("bowel", "Timed bowel programme")}${chk("ad", "Pounding headache, flushing/sweating above lesion, BP very high")}${chk("oh", "Dizzy/faint when sat up")}${chk("spas", "Troublesome spasticity")}${chk("mood", "Low mood / hopelessness")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, lvl = g("lvl").value, out = U.$(".out", el), L = [];
      if (c("ad")) L.push("<b>Possible autonomic dysreflexia — EMERGENCY</b>: sit up, loosen clothing, check/empty bladder (kinked catheter?), check bowel and skin; treat persistent very high BP and get senior help. (First-aid steps: standard teaching.)");
      if (lvl === "c3") L.push("C3 or above: ventilator dependence likely — respiratory team.");
      else if (lvl === "c4" || lvl === "c6") L.push("Cervical/high thoracic injury (down to T4): respiratory risk — chest physio, cough assist, watch vital capacity.");
      if (!c("turn")) L.push("<b>Start 2-hourly turning</b> and a pressure-relieving surface now.");
      if (c("skin")) L.push("Skin damage: offload the area completely, nutrition, wound care; review cushion/mattress.");
      if (!c("cath")) L.push("Set up a bladder programme with intermittent catheterisation.");
      if (!c("bowel")) L.push("Set up a timed bowel programme with laxative stimulation.");
      if (c("oh")) L.push("Orthostatic hypotension: gradual tilt-table training; compression stockings, elastic bandage or abdominal binder.");
      if (c("spas")) L.push("Spasticity: stretching; oral baclofen or tizanidine; intrathecal baclofen if oral fails.");
      if (c("mood")) L.push("Depression is common — emotional care, involve family, mental health referral.");
      L.push(g("cmp").value === "c" ? "Complete injury: useful return below the level is unlikely — focus on independence with aids." : "Incomplete injury: better recovery potential — intensive physiotherapy.");
      L.push("Also: DVT prevention, passive stretching against contractures, vocational planning.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* ampcheck: Merck Leg amputation rehabilitation (Dec 2025) */
  ampcheck(el, U) {
    el.innerHTML = `<h4>Leg amputee: stage, energy cost and problem check</h4><div class="row">${sel("lvl", "Level", [["b", "Below knee"], ["a", "Above knee"]])}<label>Weeks since surgery<input type="number" data-k="wk" placeholder="e.g. 2"></label></div><div class="checks" style="margin-top:8px">${chk("stab", "Medically stable")}${chk("shr", "Shrinker/bandage worn 24 h")}${chk("con", "Hip or knee will not fully straighten")}${chk("socp", "Pain mainly when wearing the socket")}${chk("lump", "Tender palpable lump at the end")}${chk("phan", "Pain felt in the missing foot")}${chk("skin", "Redness, blister or broken skin")}${chk("frail", "Frail / heart or lung disease")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, wk = U.num(g("wk")), a = g("lvl").value === "a", out = U.$(".out", el), L = [];
      L.push(`Energy cost of walking with a prosthesis: about <b>${a ? "+60–100%" : "+10–40%"}</b> (${a ? "above" : "below"}-knee) — build endurance.`);
      if (c("frail") && a) L.push("Frail with above-knee amputation: discuss wheelchair vs prosthesis with the team.");
      if (!c("stab")) L.push("Not yet stable: wound care, pain control, positioning (knee/hip straight), breathing exercises.");
      else L.push(wk > 0 && wk < 3 ? "Early phase: parallel-bar standing and balance, hip/knee stretching, strengthen all limbs." : "Plan/continue temporary prosthesis and gait training; permanent limb once shrinkage stops.");
      if (!c("shr")) L.push("Start an elastic shrinker or bandage worn 24 h/day.");
      if (c("con")) L.push("<b>Flexion contracture</b> — extension brace and intensive stretching now; it blocks prosthesis use.");
      if (c("socp")) L.push("Socket-related pain (commonest cause) — adjust sock ply/liner; prosthetist review.");
      if (c("lump")) L.push("Possible neuroma — ultrasound therapy, injection, cryotherapy, tight bandaging; surgery if refractory. Bony lump → x-ray for spur.");
      if (c("phan")) L.push("Phantom pain — exercise both limbs, massage, percussion, vibration; gabapentin may help.");
      if (c("skin")) L.push("<b>Skin breakdown — stop wearing the prosthesis until healed</b>; check fit, weight, glucose.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* cardiorehab: Merck Cardiovascular rehabilitation (Dec 2025): HR <60% max inpatient, <70% home; MET levels */
  cardiorehab(el, U) {
    el.innerHTML = `<h4>Cardiac rehab: heart-rate limit and activity level</h4><div class="row"><label>Age years<input type="number" data-k="age" placeholder="e.g. 58"></label>${sel("set", "Setting", [["h", "In hospital"], ["o", "At home"]])}<label>Max METs tolerated on test<input type="number" data-k="met" step="0.5" placeholder="e.g. 5"></label><label>Minutes at that level<input type="number" data-k="min" placeholder="e.g. 6"></label></div><div class="checks" style="margin-top:8px">${chk("sym", "Chest pain, breathlessness or light-headedness with activity")}${chk("hr", "High-risk (arrhythmia, poor LV function, residual ischaemia)")}${chk("bb", "Taking a beta-blocker")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), age = n("age"), out = U.$(".out", el), L = [];
      if (c("sym")) L.push("<b>Symptoms with activity — stop exercise and reassess cardiac status before continuing.</b>");
      if (age > 0) {
        const mx = 220 - age, pct = g("set").value === "h" ? 0.6 : 0.7;
        L.push(`Age-predicted maximum ≈ ${mx}/min (220 − age). Keep heart rate <b>below ${Math.round(mx * pct)}/min</b> (${pct * 100}% — ${g("set").value === "h" ? "in hospital" : "at home"}).`);
      }
      if (c("bb")) L.push("Beta-blocker blunts heart rate — also use symptoms and effort to guide intensity.");
      const met = n("met"), min = n("min");
      if (met > 0) {
        if (met >= 5 && min >= 6) L.push("Tolerated 5 METs for 6 min: light activities at home (e.g. light housework) with rests; sexual activity (~5–6 METs) when comfortable.");
        else if (met >= 4) L.push("4–5 METs tolerated: walking 3–5 km/h, light housework (2–4 METs); build up.");
        else L.push("Below 4 METs: very light activities; supervised progression.");
      }
      if (c("hr")) L.push("High-risk patient: exercise only in an equipped, supervised rehabilitation setting.");
      if (!L.length) L.push("Enter age, setting and exercise test result.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* pulmrehab: Merck Pulmonary rehabilitation (Jul 2026); Supplemental oxygen therapy (Jul 2026) */
  pulmrehab(el, U) {
    el.innerHTML = `<h4>Pulmonary rehabilitation: refer? progress?</h4><div class="row">${sel("dx", "Diagnosis", [["copd", "COPD"], ["bx", "Bronchiectasis"], ["ild", "Interstitial lung disease"], ["ph", "Pulmonary hypertension"], ["cov", "Post-COVID"], ["oth", "Asthma / lung cancer / other chronic lung disease"]])}<label>Days since exacerbation discharge<input type="number" data-k="dd" placeholder="blank if none"></label></div><div class="row"><label>6MWT start (m)<input type="number" data-k="w0" placeholder="e.g. 150"></label><label>6MWT now (m)<input type="number" data-k="w1" placeholder="e.g. 230"></label><label>Lowest SpO₂ on walking %<input type="number" data-k="sat" placeholder="e.g. 86"></label></div><div class="checks" style="margin-top:8px">${chk("breath", "Breathless on daily activities despite treatment")}${chk("ang", "Untreated angina or LV dysfunction")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), out = U.$(".out", el), L = [];
      const dd = g("dd").value === "" ? null : n("dd"), dx = g("dx").value;
      if (dx === "copd" && dd !== null) L.push(dd <= 21 ? `<b>Refer now</b> — within 3 weeks of exacerbation discharge (day ${dd}); starting within 3 months lowers 1-year mortality and readmissions.` : `Day ${dd} after discharge — past the 3-week target; refer as soon as possible.`);
      else if (c("breath") || dx !== "copd") L.push("Indicated: pulmonary rehabilitation benefits " + (dx === "copd" ? "COPD at any stage" : "this condition") + " — refer.");
      if (c("ang")) L.push("Relative contraindication (untreated angina/LV dysfunction): cardiac review before exercise; education and other components can start.");
      const sat = n("sat");
      if (sat > 0 && sat <= 88) L.push(`Exertional SpO₂ ${sat}% (≤88%) — supplemental oxygen during exercise; check long-term oxygen criteria.`);
      const w0 = n("w0"), w1 = n("w1");
      if (w0 > 0 && w1 > 0) L.push(`6-minute walk change: <b>${w1 - w0 > 0 ? "+" : ""}${w1 - w0} m</b> (${Math.round(100 * (w1 - w0) / w0)}%).`);
      L.push("Programme: ~36 sessions, 2–3/week for 8–12 weeks — endurance + strength (± interval training), inspiratory muscle training, education, nutrition, psychosocial support.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
