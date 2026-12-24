/* Calculators for batch N-154 (22 Dec 2026, session fac334e4): ecgcheck, qtrisk, serumsick, arthbite, mpi.
   Sources as named on each page: Utah ECG / WSU normal values (PR 120–200 ms; QRS < 100 normal, 100–120 borderline, > 120 wide; axis
   −30° to +90°; QTc < 450 men / < 470 women; Bazett QTc = QT/√RR); drug-induced QT reviews (QTc > 500 ms 2–3-fold TdP risk; risk factors
   female sex, K < 3.4, low Mg/Ca, bradycardia, polypharmacy; magnesium, high-normal K, stop QT drugs); RCH Melbourne serum sickness
   (rash/fever/polyarthritis 5–14 days after antiserum or drugs); StatPearls/AAFP centipede and spider bites; Jones AFP 2000 mass
   psychogenic illness. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const qtcOf = (qt, hr) => Math.round(qt / Math.sqrt(60 / hr));

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    ecgcheck(el, U) {
      el.innerHTML = `<h4>ECG measurements</h4>
<div class="grid">${num("hr", "Heart rate (/min)", "e.g. 75")}${num("pr", "PR interval (ms)", "e.g. 160")}${num("qrs", "QRS duration (ms)", "e.g. 90")}${num("qt", "QT interval (ms)", "e.g. 380")}${sel("sex", "Sex", [["m", "Male"], ["f", "Female"]])}${sel("ax", "Leads I / aVF", [["pp", "I + / aVF +"], ["pn", "I + / aVF −"], ["np", "I − / aVF +"], ["nn", "I − / aVF −"]])}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => { const x = U.$(`[data-k=${k}]`, el).value; return x === "" ? null : +x; };
        const hr = v("hr"), pr = v("pr"), qrs = v("qrs"), qt = v("qt"), sex = U.$("[data-k=sex]", el).value, ax = U.$("[data-k=ax]", el).value, L = [];
        if (hr !== null && hr > 0) L.push(`Rate ${hr}/min — ${hr < 60 ? "<b>bradycardia</b>" : hr > 100 ? "<b>tachycardia</b>" : "normal"}.`);
        if (pr !== null) L.push(`PR ${pr} ms — ${pr > 200 ? "<b>long</b> (first-degree AV block if constant)" : pr < 120 ? "<b>short</b> (pre-excitation? junctional?)" : "normal"}.`);
        if (qrs !== null) L.push(`QRS ${qrs} ms — ${qrs >= 120 ? "<b>wide</b> (bundle branch block, ventricular rhythm, hyperkalaemia, pacing)" : qrs >= 100 ? "borderline (incomplete block)" : "normal"}.`);
        if (qt !== null && hr !== null && hr > 0) {
          const c = qtcOf(qt, hr), lim = sex === "f" ? 470 : 450;
          L.push(`QTc (Bazett) <b>${c} ms</b> — ${c > 500 ? "<b>markedly prolonged (> 500): high torsades risk</b>" : c > lim ? "<b>prolonged</b>" : c < 340 ? "short — consider short QT/hypercalcaemia" : "normal"}.`);
          if (hr > 100 || hr < 60) L.push("Bazett over-corrects at fast rates and under-corrects at slow rates — interpret with care.");
        }
        const axt = { pp: "normal axis", pn: "possible left axis deviation (check lead II: negative = LAD)", np: "right axis deviation", nn: "extreme (north-west) axis" }[ax];
        L.push(`Axis: ${axt}.`);
        if (L.length === 1) L.unshift("Enter measurements.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    qtrisk(el, U) {
      el.innerHTML = `<h4>QT prolongation risk</h4>
<div class="grid">${num("qt", "QT interval (ms)", "e.g. 440")}${num("hr", "Heart rate (/min)", "e.g. 70")}${num("base", "Baseline QTc before drug (ms), if known", "e.g. 430")}</div>
<div class="checks">${chk("fem", "Female")}${chk("age", "Age > 65")}${chk("lowk", "Potassium < 3.5 mmol/L")}${chk("lowmg", "Low magnesium or calcium")}${chk("brady", "Bradycardia or heart block")}${chk("hf", "Heart failure or recent MI")}${chk("multi", "Two or more QT-prolonging drugs")}${chk("tdp", "Palpitations, syncope or polymorphic VT seen")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, v = k => { const x = U.$(`[data-k=${k}]`, el).value; return x === "" ? null : +x; };
        const qt = v("qt"), hr = v("hr"), base = v("base"), L = [];
        const rf = ["fem", "age", "lowk", "lowmg", "brady", "hf", "multi"].filter(g).length;
        if (g("tdp")) L.push("<b>Possible torsades</b>: cardiac monitor, defibrillator ready (defibrillate if unstable), magnesium sulfate IV, stop all QT drugs, correct K to high-normal.");
        if (qt !== null && hr !== null && hr > 0) {
          const c = qtcOf(qt, hr), lim = g("fem") ? 470 : 450;
          L.push(`QTc (Bazett) <b>${c} ms</b>.`);
          const rise = base !== null ? c - base : null;
          if (c > 500 || (rise !== null && rise > 60)) L.push(`<b>High risk</b>${rise !== null && rise > 60 ? ` (rise of ${rise} ms)` : ""}: stop or avoid QT-prolonging drugs, continuous monitoring, correct K and Mg.`);
          else if (c > lim) L.push("Prolonged: avoid adding QT drugs, correct electrolytes, repeat ECG.");
          else L.push("QTc within normal limits.");
        } else L.push("Enter QT and heart rate for QTc.");
        L.push(`Risk factors ticked: <b>${rf}</b>${rf >= 3 ? " — high background risk; ECG before and after any QT drug" : ""}.`);
        if (g("lowk") || g("lowmg")) L.push("Replace potassium (aim high-normal) and magnesium.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    serumsick(el, U) {
      el.innerHTML = `<h4>Serum sickness check</h4>
<div class="grid">${num("days", "Days since antiserum/drug started", "e.g. 9")}${sel("trig", "Exposure", [["asv", "Anti-snake venom"], ["erig", "Equine rabies immunoglobulin / other antiserum"], ["mab", "Monoclonal antibody (e.g. rituximab)"], ["abx", "Antibiotic (amoxicillin, cefaclor)"], ["none", "None identified"]])}</div>
<div class="checks">${chk("rash", "Itchy urticarial/morbilliform rash")}${chk("fever", "Fever > 38.5 °C")}${chk("joint", "Joint pain or swelling")}${chk("nodes", "Swollen lymph nodes or face/hand oedema")}${chk("muc", "Mouth ulcers, blisters or skin peeling")}${chk("urine", "Blood or protein in urine")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, d = U.$("[data-k=days]", el).value, trig = U.$("[data-k=trig]", el).value, L = [];
        if (g("muc")) { L.push("<b>Mucosal involvement/blistering — not serum sickness. Think SJS/TEN or erythema multiforme: urgent referral.</b>"); out.innerHTML = ul(L); return; }
        const days = d === "" ? null : +d, n = ["rash", "fever", "joint", "nodes"].filter(g).length;
        const timing = days !== null && days >= 5 && days <= 21;
        if (trig !== "none" && timing && n >= 2) L.push(`<b>Serum sickness${trig === "abx" ? "-like reaction" : ""} likely</b> (${n} features, day ${days}).`);
        else if (n >= 2) L.push("Features fit, but timing/exposure atypical — consider viral illness, other drug reaction.");
        else L.push("Few features — consider other causes.");
        if (n) {
          L.push(`${trig === "abx" ? "Stop the antibiotic and record as allergy. " : "Record the reaction in the notes. "}Cetirizine for itch; paracetamol/ibuprofen for fever and joints.`);
          if (g("fever") && g("joint") || g("urine")) L.push("Severe or kidney involvement: short course of prednisolone (e.g. 0.5–1 mg/kg/day, max about 50 mg, 5–7 days); urinalysis and creatinine.");
          L.push("Explain it is self-limiting (1–2 weeks) and not a new infection.");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    arthbite(el, U) {
      el.innerHTML = `<h4>Centipede or spider bite — how severe?</h4>
<div class="grid">${sel("who", "Creature", [["cent", "Centipede"], ["spid", "Spider"], ["unk", "Unknown"]])}</div>
<div class="checks">${chk("ana", "Wheeze, throat swelling, low BP (anaphylaxis)")}${chk("spread", "Pain spreading from bite, sweating, cramps")}${chk("chest", "Chest pain")}${chk("urine", "Dark urine or muscle pain")}${chk("ulcer", "Ulcer/black centre or pus")}${chk("child", "Young child or bite on head/neck")}${chk("td", "Tetanus not up to date")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, who = U.$("[data-k=who]", el).value, L = [];
        if (g("ana")) L.push("<b>Anaphylaxis — adrenaline IM now</b>, oxygen, fluids; see anaphylaxis pages.");
        if (g("spread") && who !== "cent") L.push("<b>Possible widow-spider envenoming</b>: strong analgesia (opioids), observe BP; refer for specialist care.");
        if (g("chest")) L.push("Chest pain: ECG and troponin — treat as cardiac until excluded.");
        if (g("urine")) L.push("Check CK, creatinine and urine — rhabdomyolysis/kidney injury possible; IV fluids.");
        if (g("ulcer")) L.push("Ulcer/pus: most likely bacterial infection — culture, drain, antibiotics; necrotic spider bites are rare.");
        if (g("child")) L.push("Child or head/neck bite: observe longer for systemic effects and airway swelling.");
        const sys = g("ana") || g("spread") || g("chest") || g("urine");
        if (!sys) L.push(`${who === "cent" ? "Centipede bite: " : ""}local care — wash, cold or warm (≤ 45 °C) soak for pain, paracetamol/ibuprofen, antihistamine for itch.`);
        if (g("td")) L.push("Give tetanus-diphtheria (Td) vaccine.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    mpi(el, U) {
      el.innerHTML = `<h4>Cluster of sudden illness — psychogenic or toxic?</h4>
<div class="grid">${num("n", "Number affected", "e.g. 15")}</div>
<div class="checks">${chk("obj", "Objective signs (low SpO₂, miosis, vomiting, rash, fever)")}${chk("adults", "Adults, staff or animals also affected")}${chk("odour", "Persistent odour/visible substance at site")}${chk("meal", "Shared meal before onset")}${chk("spread", "Spread by sight/word; started after index case or rumour")}${chk("teen", "Mostly adolescent girls")}${chk("norm", "Vitals and examination normal in most")}${chk("rec", "Recurs when group reassembles")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, n = U.$("[data-k=n]", el).value, L = [];
        const toxic = ["obj", "adults", "odour", "meal"].filter(g).length, psy = ["spread", "teen", "norm", "rec"].filter(g).length;
        if (toxic) L.push(`<b>Exclude a real cause first</b> (${toxic} red flag${toxic > 1 ? "s" : ""}): ${g("odour") ? "evacuate and inspect site (gas, pesticide, CO); " : ""}${g("meal") ? "food poisoning work-up; " : ""}treat objective signs; notify the dzongkhag health office.`);
        if (psy >= 3 && !g("obj")) L.push("<b>Mass psychogenic illness likely</b>: separate affected students from each other, quiet area, calm consistent explanation, avoid mass ambulance transfer, involve counsellor, teachers and parents.");
        else if (psy >= 2) L.push("Psychogenic features present — keep investigating while reassuring.");
        if (n !== "" && +n >= 10) L.push("Large cluster: one coordinating clinician and one public message; avoid sensational media.");
        if (!toxic && !psy) L.push("Tick the features of the cluster.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
