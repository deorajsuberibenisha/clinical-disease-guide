/* Calculators for batch N-121 (16 Dec 2026). Sources as named on each page. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    scorpgrade(el, U) {
      el.innerHTML = `<h4>Scorpion sting: grade and prazosin</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 15")}${num("age", "Age (years)", "e.g. 4")}${num("hrs", "Hours since sting", "e.g. 1")}</div>
<div class="checks">${chk("pain", "Local pain / tingling")}${chk("auto", "Sweating, salivation, vomiting, cold limbs or priapism")}${chk("htn", "High BP or fast pulse")}${chk("pe", "Breathless, crackles, pink frothy sputum")}${chk("shock", "Low BP, poor perfusion")}${chk("neuro", "Agitation, abnormal eye movements, spasms or seizures")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const wt = v("wt"), age = v("age"), h = v("hrs");
        if (!isNaN(wt) && !(wt >= 2 && wt <= 200)) { out.innerHTML = ul(["Check weight (2–200 kg)."]); return; }
        if (!isNaN(age) && !(age >= 0 && age <= 110)) { out.innerHTML = ul(["Check age (0–110)."]); return; }
        if (!isNaN(h) && !(h >= 0 && h <= 72)) { out.innerHTML = ul(["Check hours (0–72)."]); return; }
        const gr = g("pe") || g("shock") ? 3 : g("neuro") ? 4 : g("auto") || g("htn") ? 2 : g("pain") ? 1 : 0;
        if (!gr) { out.innerHTML = ul(["Tick the signs present."]); return; }
        L.push(["", "<b>Grade 1 — local</b>: cold pack, paracetamol/ibuprofen; local anaesthetic infiltration if severe (Merck; infiltration expert).", "<b>Grade 2 — autonomic storm</b>: start prazosin, admit, monitor BP/pulse/SpO₂ hourly (expert; Merck notes prazosin may prevent pulmonary oedema).", "<b>Grade 3 — cardiovascular</b>: oxygen, sit up, ICU/HDU; prazosin if BP allows; dobutamine/nitrates for pulmonary oedema; antivenom if available (expert; Merck).", "<b>Grade 4 — neurological</b>: diazepam for spasms/seizures (Merck benzodiazepines), airway support, ICU; antivenom if available (Merck)."][gr]);
        if (gr >= 2 && !g("shock")) {
          if (!isNaN(wt)) { const d = Math.min(30 * wt, 500); L.push(`Prazosin ${d >= 100 ? (d / 1000).toFixed(2) + " mg" : d.toFixed(0) + " µg"} orally (30 µg/kg, max 500 µg), repeat every 3 h until limbs warm and BP settles; lie flat — first-dose hypotension (expert).`); }
          else L.push("Enter weight for prazosin dose (30 µg/kg, max 500 µg) (expert).");
        }
        if (g("shock")) L.push("Hypotension: hold prazosin; fluids cautiously, inotropes; urgent referral (expert).");
        if ((!isNaN(age) && age < 6) || (!isNaN(wt) && wt < 20)) L.push("Young child: highest risk of death (Merck) — admit and observe at least 6 h even if well (observation period expert).");
        else if (gr === 1) L.push(`Observe ${!isNaN(h) && h >= 4 ? "— already " + h + " h with local signs only: can be discharged with advice" : "for at least 4 h"} (expert).`);
        L.push("Tetanus prophylaxis per status (Merck). Avoid atropine and incision/tourniquet (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    whiplashcs(el, U) {
      el.innerHTML = `<h4>Neck injury: Canadian C-spine rule and whiplash grade</h4>
<div class="row">${num("age", "Age (years)", "e.g. 35")}</div>
<p><b>High-risk</b></p><div class="checks">${chk("mech", "Dangerous mechanism (fall ≥ 1 m/5 stairs, axial load, high-speed/rollover/ejection, bicycle collision)")}${chk("par", "Paraesthesia in limbs")}</div>
<p><b>Low-risk</b></p><div class="checks">${chk("rear", "Simple rear-end crash")}${chk("sit", "Sitting up in clinic / ambulatory at any time")}${chk("delay", "Delayed onset of neck pain")}${chk("nomid", "No midline cervical tenderness")}</div>
<p><b>Examination</b></p><div class="checks">${chk("rot", "Can actively rotate neck 45° left and right")}${chk("rom", "Reduced range / point tenderness")}${chk("neuro", "Weakness, reflex or sensory change")}${chk("gcs", "Not alert (GCS < 15) or unstable")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = v("age");
        if (!isNaN(age) && !(age >= 1 && age <= 110)) { out.innerHTML = ul(["Check age (1–110)."]); return; }
        if (g("gcs")) { out.innerHTML = ul(["Rule does not apply (not alert/unstable) — immobilise, ATLS assessment, imaging (expert)."]); return; }
        if (!isNaN(age) && age < 16) L.push("Under 16: rule not validated — use paediatric approach (expert).");
        const high = (!isNaN(age) && age >= 65) || g("mech") || g("par");
        const low = g("rear") || g("sit") || g("delay") || g("nomid");
        if (high) L.push("<b>High-risk factor present → imaging</b> (CT preferred where available; X-ray otherwise) with neck immobilised (Canadian C-spine rule, expert).");
        else if (!low) L.push("<b>No low-risk factor → imaging</b> (rule, expert).");
        else if (!g("rot")) L.push("<b>Cannot rotate 45° → imaging</b> (rule, expert).");
        else L.push("<b>No imaging needed</b> — high-risk absent, low-risk present, rotates 45° (Canadian C-spine rule, expert).");
        const gr = g("neuro") ? "III" : g("rom") ? "II" : "I";
        L.push(`Whiplash grade ${gr} (Quebec Task Force, expert)${gr === "III" ? " — neurological signs: urgent assessment (NHS red flags: tingling, weakness)" : ""}.`);
        if (!high && gr !== "III") L.push("Advice: paracetamol/ibuprofen, keep active, gentle movement, <b>no collar</b>; review if not better in 1 week; most recover in 2–3 months (NHS).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    floattri(el, U) {
      el.innerHTML = `<h4>Floaters and flashes: urgency</h4>
<div class="row">${num("age", "Age (years)", "e.g. 60")}${num("days", "Days since symptoms began", "e.g. 1")}</div>
<div class="checks">${chk("new", "New or suddenly increased floaters")}${chk("flash", "Flashes of light (one eye)")}${chk("curtain", "Shadow or curtain over part of vision")}${chk("blur", "Blurred or reduced vision")}${chk("pain", "Eye pain or red eye")}${chk("surg", "Recent eye surgery or eye injury")}${chk("myop", "Very short-sighted (high myopia)")}${chk("dm", "Diabetes")}${chk("bilat", "Both eyes, zigzag lights, then headache")}${chk("stable", "Same floaters for months, unchanged")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = v("age"), d = v("days");
        if (!isNaN(age) && !(age >= 1 && age <= 110)) { out.innerHTML = ul(["Check age (1–110)."]); return; }
        if (!isNaN(d) && !(d >= 0 && d <= 3650)) { out.innerHTML = ul(["Check days (0–3650)."]); return; }
        if (g("curtain") || g("blur")) L.push("<b>EMERGENCY</b>: possible retinal detachment or vitreous haemorrhage — same-day ophthalmology, dilated indirect ophthalmoscopy (Merck; NHS).");
        else if (g("new") || g("flash") || g("surg") || g("pain")) L.push("<b>URGENT — same day</b>: dilated retinal examination to exclude a retinal tear (Merck red flags; NHS).");
        else if (g("bilat")) L.push("Both eyes with zigzags and headache: likely migraine aura (Merck) — examine if atypical or first episode after 50 (expert).");
        else if (g("stable")) L.push("Long-standing stable floaters with normal vision: usually harmless — reassure (NHS).");
        else L.push("Tick the features present.");
        if (g("pain")) L.push("Pain/red eye with floaters: consider uveitis/vitritis or endophthalmitis (Merck).");
        if (g("dm") && (g("new") || g("blur"))) L.push("Diabetes: vitreous haemorrhage from proliferative retinopathy (Merck).");
        if (g("myop") || g("surg")) L.push("Higher detachment risk (myopia/surgery/trauma) (Merck).");
        if (!isNaN(age) && age >= 50 && age <= 75 && (g("new") || g("flash"))) L.push("Age 50–75 with new floaters/flashes fits posterior vitreous detachment — still needs a dilated exam to exclude a tear (Merck).");
        L.push("Safety-net: return immediately for a curtain, a shower of new floaters, more flashes or worse vision (NHS).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    severchk(el, U) {
      el.innerHTML = `<h4>Child heel pain: Sever disease or not?</h4>
<div class="row">${num("age", "Age (years)", "e.g. 10")}</div>
<div class="checks">${chk("act", "Very active — running/jumping sport")}${chk("ex", "Pain during or after exercise, better with rest")}${chk("sq", "Pain on squeezing both sides of the heel")}${chk("both", "Both heels")}${chk("night", "Night pain or pain at rest")}${chk("fever", "Fever, redness or marked swelling")}${chk("trauma", "Clear injury / sudden pain")}${chk("joints", "Other joints swollen or morning stiffness")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = v("age");
        if (isNaN(age)) { out.innerHTML = ul(["Enter age."]); return; }
        if (!(age >= 1 && age <= 25)) { out.innerHTML = ul(["Age 1–25 years."]); return; }
        const red = g("night") || g("fever") || g("trauma") || g("joints");
        if (red) L.push("<b>Red flags</b> — not typical of Sever disease: X-ray" + (g("fever") ? ", CBC/CRP (infection)" : "") + (g("joints") ? ", assess for juvenile arthritis" : "") + (g("trauma") ? "; fracture/Achilles injury (NHS)" : "") + " (expert).");
        const typ = age >= 8 && age <= 15 && (g("ex") || g("sq"));
        if (!red && typ) L.push(`Fits <b>Sever disease</b> (calcaneal apophysitis) — usual age 8–12, active children (healthdirect)${g("sq") ? "; positive squeeze test (expert)" : ""}. No X-ray needed (healthdirect).`);
        if (!red && !typ && (age < 7 || age > 15)) L.push(`Age ${age} is outside the usual range (uncommon after 15, healthdirect) — consider other causes; X-ray if not settling (expert).`);
        if (!red && typ) L.push("Plan: cut down running/jumping while painful, keep swimming/cycling; ice after activity; daily calf stretches; heel cushions; no studded boots; paracetamol/ibuprofen if needed; resolves over months to 2–3 years (healthdirect).");
        if (!L.length) L.push("Tick the features present.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    engorgechk(el, U) {
      el.innerHTML = `<h4>Painful breasts after birth: triage</h4>
<div class="row">${num("day", "Days since birth", "e.g. 4")}${num("temp", "Temperature (°C)", "e.g. 37.4")}${sel("bf", "Feeding plan", [["bf", "Breastfeeding / expressing"], ["no", "Not breastfeeding"]])}</div>
<div class="checks">${chk("both", "Both breasts hard, swollen, painful")}${chk("latch", "Baby cannot latch / areola flat and tight")}${chk("lump", "One tender lump")}${chk("red", "Red, hot wedge-shaped area")}${chk("flu", "Chills, aches, feels unwell")}${chk("fluct", "Soft fluctuant swelling")}${chk("persist", "Lump persisting > 1 week")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const d = v("day"), t = v("temp"), bf = U.$("[data-k=bf]", el).value;
        if (!isNaN(d) && !(d >= 0 && d <= 730)) { out.innerHTML = ul(["Check days (0–730)."]); return; }
        if (!isNaN(t) && !(t >= 34 && t <= 42)) { out.innerHTML = ul(["Check temperature (34–42 °C)."]); return; }
        const fev = !isNaN(t) && t >= 38.5;
        if (g("fluct")) L.push("<b>Possible abscess</b>: ultrasound, aspiration/drainage, antibiotics — refer (expert).");
        if (g("red") || fev || g("flu")) L.push(`<b>Mastitis</b>${fev ? " (fever ≥ 38.5 °C suggests infection)" : ""}: keep removing milk, cold compresses, analgesia, supportive bra; antibiotics effective against S. aureus if not improving in 12–24 h (Merck) — see mastitis chapter.`);
        else if (g("lump")) L.push("<b>Plugged duct</b>: keep feeding from that side, warm compress and massage before feeds, vary positions, avoid underwire bras (Merck).");
        if (g("both") && bf === "bf") L.push(`<b>Engorgement</b>${!isNaN(d) && d >= 2 && d <= 7 ? " — typical timing (days 3–5, Merck)" : ""}: feed often (8–12 times/24 h, expert); before feeds warmth, massage and hand-express to soften the areola; cool compresses between feeds; ibuprofen; express only for comfort (Merck).`);
        if (g("latch")) L.push("Latch difficulty: soften the areola first (Merck); reverse-pressure softening; check for tongue-tie (expert; Merck notes ankyloglossia).");
        if (bf === "no") L.push("Not breastfeeding: firm support, cold packs, analgesics, avoid nipple stimulation while lactation subsides (Merck).");
        if (g("persist")) L.push("Persistent lump: examine and ultrasound to exclude other causes including cancer (Merck).");
        if (!L.length) L.push("Tick the findings.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }

  });
})();
