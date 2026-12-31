/* N-386 calculators: ccscalc, scapcalc, damcalc, crscalc, blephcalc. Sources on each page (AO Spine SCI timing, scapula fracture reviews, DLRPN reviews, ASTCT grading, AAO blepharospasm). */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const build = (el, U, title, nums, checks, fn) => {
    el.innerHTML = `<h4>${title}</h4>${nums.length ? `<div class="row">${nums.map(a => num(...a)).join("")}</div>` : ""}<div class="checks">${checks.map(a => chk(...a)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const out = U.$(".out", el), v = k => { const i = U.$(`[data-k=${k}]`, el); return i ? parseFloat(i.value) : NaN; }, g = k => U.$(`[data-k=${k}]`, el).checked;
    const go = () => { const r = fn(v, g); out.innerHTML = ul(r === null ? ["Check values."] : r); };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  };
  const n = x => !isNaN(x);
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
    ccscalc(el, U) {
      build(el, U, "Central cord pattern", [["uems", "Upper limb motor score (0–50)", "e.g. 20"], ["lems", "Lower limb motor score (0–50)", "e.g. 40"], ["map", "Mean arterial pressure (mmHg)", "e.g. 80"], ["age", "Age (years)", "e.g. 72"]], [["comp", "MRI shows ongoing cord compression"], ["unstable", "Fracture/ligamentous instability"], ["ret", "Urinary retention"]], (v, g) => {
        const u = v("uems"), lo = v("lems"), m = v("map"), a = v("age"), L = [];
        if (![u, lo].every(x => n(x) && x >= 0 && x <= 50) || !n(m) || m < 20 || m > 200 || !n(a) || a < 1 || a > 110) return null;
        const diff = lo - u;
        L.push(diff >= 10 ? "Arms weaker than legs by " + diff + " points: consistent with central cord syndrome." : "Pattern not typical of central cord (difference " + diff + ") — consider other incomplete cord syndromes.");
        if (m < 85) L.push("MAP " + m + ": raise to 85–90 mmHg (fluids, then noradrenaline) for up to 7 days.");
        if (g("comp") || g("unstable")) L.push("Compression/instability: spinal surgery — decompression within 24 h when feasible (AO Spine).");
        else L.push("No compression or instability: collar, close monitoring, early rehabilitation.");
        if (g("ret")) L.push("Urinary retention: catheter, bladder programme.");
        L.push(a < 50 ? "Younger age: better recovery prospects." : "Older age: recovery slower; hands recover last; watch for delirium, pressure sores.");
        return L;
      });
    },
    scapcalc(el, U) {
      build(el, U, "Scapula fracture decision", [["step", "Glenoid articular step (mm; 0 if not involved)", "e.g. 0"], ["disp", "Medial/lateral displacement (mm)", "e.g. 10"], ["ang", "Angulation (degrees)", "e.g. 20"], ["gpa", "Glenopolar angle (degrees; 40 if not measured)", "e.g. 35"]], [["float", "Ipsilateral clavicle fracture/AC disruption (floating shoulder)"], ["instab", "Glenohumeral instability"], ["chest", "Rib fractures/pneumothorax/lung contusion"], ["pulse", "Absent pulse or plexus deficit"], ["tbi", "Severe head injury or unstable C-spine"]], (v, g) => {
        const s = v("step"), d = v("disp"), a = v("ang"), p = v("gpa"), L = [];
        if (!n(s) || s < 0 || s > 50 || !n(d) || d < 0 || d > 150 || !n(a) || a < 0 || a > 180 || !n(p) || p < 5 || p > 90) return null;
        if (g("pulse")) L.push("Neurovascular deficit: CT angiography, consider scapulothoracic dissociation — vascular/plexus surgery.");
        if (g("chest")) L.push("Treat chest injuries first (drain, analgesia, physiotherapy).");
        const ind = []; if (s >= 4) ind.push("glenoid step " + s + " mm"); if (g("instab")) ind.push("instability"); if (d >= 20) ind.push("displacement " + d + " mm"); if (a >= 45) ind.push("angulation " + a + "°"); if (p < 22) ind.push("glenopolar angle " + p + "°"); if (g("float")) ind.push("floating shoulder");
        if (ind.length) L.push("Operative indications (" + ind.join(", ") + "): orthopaedic ORIF referral" + (g("tbi") ? " — delay until head/C-spine allow." : "."));
        else L.push("Non-operative: sling 1–2 weeks, pendulum exercises, progressive ROM, strengthening from 6 weeks.");
        return L;
      });
    },
    damcalc(el, U) {
      build(el, U, "Diabetic amyotrophy check", [["age", "Age (years)", "e.g. 62"], ["wl", "Weight loss (kg)", "e.g. 10"], ["a1c", "HbA1c (%)", "e.g. 7.5"]], [["pain", "Severe thigh/hip pain"], ["prox", "Proximal leg weakness (quadriceps/hip flexors)"], ["knee", "Absent knee reflex"], ["back", "Back pain radiating below knee in a dermatome"], ["bil", "Spread to other leg"], ["red", "Night sweats, cancer history or very high ESR"]], (v, g) => {
        const a = v("age"), w = v("wl"), h = v("a1c"), L = [];
        if (!n(a) || a < 18 || a > 110 || !n(w) || w < 0 || w > 80 || !n(h) || h < 4 || h > 20) return null;
        const s = [g("pain"), g("prox"), g("knee"), w >= 5, a >= 50].filter(Boolean).length;
        L.push(s >= 4 ? "Diabetic amyotrophy likely — confirm with NCS/EMG; MRI lumbar spine to exclude compression." : s >= 2 ? "Possible diabetic amyotrophy — MRI spine and NCS/EMG." : "Less typical — consider other causes.");
        if (g("back")) L.push("Dermatomal radiation: lumbar radiculopathy also likely — MRI.");
        if (g("red") || w >= 15) L.push("Marked weight loss/red flags: screen for malignancy.");
        if (g("pain")) L.push("Pain: gabapentin or amitriptyline; short-term opioid if severe; specialist for IV methylprednisolone in severe progressive cases.");
        L.push("Physiotherapy, walking aid, falls prevention; HbA1c " + h + "% — steady glucose control.");
        if (g("bil")) L.push("Bilateral spread is common; recovery over months to 2 years.");
        return L;
      });
    },
    crscalc(el, U) {
      build(el, U, "CRS / ICANS grade (ASTCT)", [["temp", "Temperature (°C)", "e.g. 38.6"], ["ice", "ICE score (0–10)", "e.g. 10"]], [["hypo", "Hypotension"], ["vaso1", "Needs one vasopressor"], ["vasom", "Needs multiple vasopressors"], ["lowo2", "Low-flow oxygen (≤ 6 L/min)"], ["higho2", "High-flow oxygen/mask"], ["ppv", "CPAP/BiPAP/ventilation"], ["seiz", "Seizure"], ["unarous", "Unarousable or cerebral oedema"]], (v, g) => {
        const t = v("temp"), ic = v("ice"), L = [];
        if (!n(t) || t < 30 || t > 44 || !n(ic) || ic < 0 || ic > 10 || Math.round(ic) !== ic) return null;
        let c = 0;
        if (t >= 38 || g("hypo") || g("lowo2") || g("higho2") || g("ppv")) c = 1;
        if (g("hypo") || g("lowo2")) c = 2;
        if (g("vaso1") || g("higho2")) c = 3;
        if (g("vasom") || g("ppv")) c = 4;
        let i = ic === 10 ? 0 : ic >= 7 ? 1 : ic >= 3 ? 2 : 3;
        if (g("seiz") && i < 3) i = 3;
        if (g("unarous")) i = 4;
        L.push(c ? "CRS grade " + c + "." : "No CRS criteria.");
        L.push(i ? "ICANS grade " + i + " (ICE " + ic + ")." : "No ICANS (ICE 10).");
        if (c >= 1) L.push("Cultures and broad-spectrum antibiotics if neutropenic; contact treating centre.");
        if (c >= 2) L.push("Tocilizumab 8 mg/kg IV (max 800 mg), may repeat after 8 h; dexamethasone 10 mg IV if no response.");
        if (i >= 1) L.push("ICANS: dexamethasone per protocol (" + (i >= 3 ? "high dose; methylprednisolone 1 g/day if refractory" : "e.g. 10 mg IV 6–12-hourly") + "); levetiracetam; avoid tocilizumab for isolated ICANS.");
        if (c >= 3 || i >= 3) L.push("Grade 3–4: ICU.");
        return L;
      });
    },
    blephcalc(el, U) {
      build(el, U, "Blepharospasm assessment", [["age", "Age (years)", "e.g. 58"]], [["bil", "Both eyes affected"], ["lower", "Lower face/cheek on same side twitches"], ["jaw", "Jaw/mouth dystonia"], ["dry", "Gritty dry eyes or blepharitis"], ["drug", "On levodopa, antipsychotic or metoclopramide"], ["noopen", "Cannot open eyes without squeezing"], ["func", "Interferes with driving/reading"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 1 || a > 110) return null;
        if (!g("bil") && g("lower")) { L.push("Unilateral with lower face: hemifacial spasm — MRI for vascular compression; botulinum toxin."); return L; }
        L.push(g("bil") ? "Bilateral involuntary closure: blepharospasm (focal dystonia)" + (g("jaw") ? " with oromandibular dystonia (Meige syndrome)." : ".") : "Unilateral eyelid twitch only: likely myokymia — reassure, reduce caffeine/fatigue.");
        if (g("dry")) L.push("Treat dry eye/blepharitis (lubricants, lid hygiene) — may trigger or worsen spasm.");
        if (g("drug")) L.push("Review drugs: levodopa, antipsychotics, metoclopramide can cause it.");
        if (g("bil")) L.push("Refer for botulinum toxin (orbicularis, corrugator, procerus) every 3–4 months; tinted lenses.");
        if (g("noopen")) L.push("Apraxia of lid opening: toxin less effective — consider pretarsal injection or protractor myectomy.");
        if (g("func")) L.push("Advise not to drive until controlled.");
        if (a < 40) L.push("Young onset: check for other neurological signs, Wilson disease, drugs.");
        return L;
      });
    }
  });
})();
