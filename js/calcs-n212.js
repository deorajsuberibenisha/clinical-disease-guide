/* Calculators for batch N-212 (23 Dec 2026): footcalc, accalc, forecalc, plateaucalc, extcalc.
   Sources as named on each page: 5th MT reviews; AC joint Cochrane/meta-analyses; OTA forearm; tibial plateau reviews; extensor mechanism reviews. */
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

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    footcalc(el, U) {
      build(el, U, "Foot injury: Ottawa rules and fracture plan", [["zone", "5th MT fracture zone (1, 2 or 3; blank if none)", "e.g. 2"], ["disp", "Displacement (mm)", "e.g. 1"]],
        [["midpain", "Midfoot zone pain"], ["t5", "Tender base of 5th metatarsal"], ["tnav", "Tender navicular"], ["nowb", "Cannot bear weight 4 steps (now and at injury)"], ["plantar", "Plantar ecchymosis / 2nd–4th MT base fracture"], ["fall", "Fall from height / heel pain"], ["athlete", "High-level athlete"], ["neuro", "Diabetic neuropathy, swollen warm foot"]],
        (v, g) => {
          const z = v("zone"), d = v("disp"), L = [];
          if ((!isNaN(z) && (z < 1 || z > 3 || z % 1)) || (!isNaN(d) && (d < 0 || d > 50))) return null;
          const xray = g("midpain") && (g("t5") || g("tnav") || g("nowb"));
          L.push(xray ? "<b>Ottawa foot rule positive: foot X-ray.</b>" : "Ottawa foot rule negative (if midfoot pain alone): X-ray not required.");
          if (!isNaN(z)) {
            if (z === 1) L.push(!isNaN(d) && d > 3 ? "Zone 1 avulsion &gt; 3 mm displaced: consider fixation." : "Zone 1 avulsion: boot/stiff shoe, weight bear as tolerated (union &gt; 90%).");
            else L.push(g("athlete") ? "Zone " + z + ": athlete — consider early screw fixation." : "Zone " + z + " (Jones/proximal shaft): non-weight-bearing cast 6–8 weeks; refer if displaced or nonunion.");
          }
          if (g("plantar")) L.push("<b>Suspect Lisfranc injury: weight-bearing X-rays (1st–2nd MT diastasis) and CT.</b>");
          if (g("fall")) L.push("<b>Calcaneal fracture risk: lateral/axial X-ray, CT; image lumbar spine and other heel.</b>");
          if (g("neuro")) L.push("<b>Possible Charcot foot: offload (total contact cast), urgent foot team.</b>");
          return L;
        });
    },

    accalc(el, U) {
      build(el, U, "AC joint injury grade estimate", [["cci", "CC distance injured side (mm)", "e.g. 18"], ["ccn", "CC distance normal side (mm)", "e.g. 10"]],
        [["post", "Clavicle displaced posteriorly (axillary view)"], ["infer", "Clavicle below acromion/coracoid"], ["xnorm", "X-ray normal, AC tender"], ["demand", "Overhead athlete / heavy manual worker"], ["tent", "Skin tenting"]],
        (v, g) => {
          const i = v("cci"), n = v("ccn"), L = [];
          if ((!isNaN(i) && (i < 1 || i > 60)) || (!isNaN(n) && (n < 1 || n > 40))) return null;
          let grade = null;
          if (g("infer")) grade = "VI"; else if (g("post")) grade = "IV";
          else if (g("xnorm")) grade = "I";
          else if (!isNaN(i) && !isNaN(n)) { const pct = (i - n) / n * 100; L.push(`CC distance increase ${pct.toFixed(0)}%.`); grade = pct < 25 ? "II" : pct <= 100 ? "III" : "V"; }
          if (!grade) { L.push("Enter both CC distances or tick a finding."); return L; }
          L.push(`<b>Estimated Rockwood type ${grade}.</b>`);
          if (grade === "I" || grade === "II") L.push("Sling 1–2 weeks, analgesia, early range of motion; return to sport 2–6 weeks.");
          else if (grade === "III") L.push(g("demand") ? "Type III, high demand: trial non-operative; early surgical opinion reasonable." : "Type III: non-operative first (earlier recovery); surgery if persistent pain/instability.");
          else L.push("<b>Type " + grade + ": refer for surgical reconstruction.</b>");
          if (g("tent")) L.push("<b>Skin tenting: urgent orthopaedic review.</b>");
          return L;
        });
    },

    forecalc(el, U) {
      build(el, U, "Forearm fracture pattern", [],
        [["ulna", "Ulnar shaft fracture"], ["radius", "Radial shaft fracture"], ["distal3", "Radius fracture in distal third"], ["rhdisl", "Radial head dislocated (radiocapitellar line broken)"], ["druj", "DRUJ disruption (wrist pain, ulnar head prominent)"], ["rhfx", "Radial head fracture"], ["open", "Open fracture"], ["pin", "Cannot extend fingers (PIN)"], ["comp", "Pain out of proportion / tense forearm"], ["displ", "Displaced (&gt; 50% or &gt; 10° angulation)"]],
        (v, g) => {
          const L = [];
          if (g("comp")) L.push("<b>Compartment syndrome concern: split cast, urgent fasciotomy assessment.</b>");
          if (g("open")) L.push("<b>Open: antibiotics within 1 h, tetanus, debridement.</b>");
          if (g("ulna") && g("rhdisl")) L.push("<b>Monteggia fracture-dislocation: urgent ulnar ORIF; open reduction of radial head if irreducible.</b>");
          else if (g("radius") && (g("druj") || g("distal3"))) L.push(g("druj") ? "<b>Galeazzi: radius ORIF, then test DRUJ and stabilise if unstable.</b>" : "Distal-third radius fracture: assess DRUJ carefully (possible Galeazzi).");
          else if (g("rhfx") && g("druj")) L.push("<b>Essex-Lopresti: fix or replace radial head (do not excise), stabilise DRUJ.</b>");
          else if (g("ulna") && g("radius")) L.push("Both-bone fracture: ORIF with compression plates in adults.");
          else if (g("ulna")) L.push(g("displ") ? "Displaced isolated ulnar fracture: ORIF." : "Isolated minimally displaced ulnar (nightstick) fracture: functional brace; image elbow to exclude Monteggia.");
          else if (g("radius")) L.push("Isolated radial shaft fracture: ORIF usually; check DRUJ and elbow.");
          if (g("pin")) L.push("PIN palsy: usually recovers after reduction; document and review.");
          if (!L.length) { L.push("Tick findings to classify; always X-ray elbow and wrist."); }
          return L;
        });
    },

    plateaucalc(el, U) {
      build(el, U, "Tibial plateau fracture helper", [["schatz", "Schatzker type (1–6)", "e.g. 2"], ["step", "Articular step/depression (mm)", "e.g. 4"], ["age", "Age (years)", "e.g. 55"]],
        [["ctdone", "CT done"], ["pulse", "Abnormal distal pulse / ABPI &lt; 0.9"], ["comp", "Compartment syndrome signs"], ["blister", "Severe swelling / fracture blisters"], ["unstable", "Varus/valgus instability in extension"], ["peroneal", "Foot drop (common peroneal)"], ["osteo", "Osteoporotic, low demand"]],
        (v, g) => {
          const s = v("schatz"), st = v("step"), a = v("age"), L = [];
          if ((!isNaN(s) && (s < 1 || s > 6 || s % 1)) || (!isNaN(st) && (st < 0 || st > 60)) || (!isNaN(a) && (a < 10 || a > 110))) return null;
          if (g("pulse")) L.push("<b>Vascular compromise: CT angiography and vascular surgery now.</b>");
          if (g("comp")) L.push("<b>Compartment syndrome: urgent fasciotomy.</b>");
          if (!g("ctdone")) L.push("Obtain CT (X-ray misses ~15%; quantify depression).");
          if (!isNaN(s) && s === 4) L.push("Schatzker IV (medial): high risk of knee dislocation/vascular injury — ABPI.");
          if (!isNaN(s) && s >= 5) L.push("Schatzker " + s + " high-energy: monitor compartments.");
          const op = (!isNaN(st) && st > 2) || g("unstable") || (!isNaN(s) && s >= 4);
          if (op) L.push(g("blister") ? "<b>Operative injury with poor soft tissues: spanning external fixator, ORIF when swelling settles.</b>" : (g("osteo") ? "Operative indication in osteoporotic patient: ORIF with graft/substitute or consider arthroplasty." : "Operative indication: ORIF."));
          else L.push("Minimally displaced, stable: hinged knee brace, toe-touch weight bearing 6–12 weeks, early motion.");
          if (g("peroneal")) L.push("Peroneal nerve injury: document, ankle-foot orthosis.");
          L.push("VTE prophylaxis while immobilised.");
          return L;
        });
    },

    extcalc(el, U) {
      build(el, U, "Knee extensor mechanism check", [["age", "Age (years)", "e.g. 55"], ["days", "Days since injury", "e.g. 3"], ["gap", "Patella fracture gap/step (mm; blank if none)", "e.g. 4"]],
        [["slr", "Cannot perform active straight leg raise"], ["supra", "Gap above patella / patella baja"], ["infra", "Gap below patella / patella alta"], ["pfx", "Patella fracture on X-ray"], ["usc", "Ultrasound/MRI shows complete tear"], ["risk", "CKD, steroids, fluoroquinolone, diabetes, gout"]],
        (v, g) => {
          const a = v("age"), d = v("days"), gp = v("gap"), L = [];
          if ((!isNaN(a) && (a < 5 || a > 110)) || (!isNaN(d) && (d < 0 || d > 3650)) || (!isNaN(gp) && (gp < 0 || gp > 80))) return null;
          let dx = null;
          if (g("pfx")) dx = "patella fracture";
          else if (g("supra")) dx = "quadriceps tendon rupture";
          else if (g("infra")) dx = "patellar tendon rupture";
          if (g("slr")) L.push("<b>No active straight leg raise: extensor mechanism disruption.</b>");
          if (dx) L.push("Likely " + dx + ".");
          if (!g("pfx") && (g("slr") || dx) && !g("usc")) L.push("Confirm with ultrasound (MRI if inconclusive).");
          if (g("pfx")) L.push((!isNaN(gp) && gp > 2) || g("slr") ? "<b>Displaced patella fracture or extensor lag: ORIF.</b>" : "Non-displaced patella fracture with intact extension: cylinder cast/extension brace.");
          else if (g("usc") || (g("slr") && dx)) {
            L.push("<b>Complete tendon rupture: early surgical repair (timing is main prognostic factor).</b>");
            if (!isNaN(d) && d > 21) L.push("Delayed &gt; 3 weeks: may need augmentation/reconstruction.");
          } else if (dx) L.push("Partial tear with intact SLR: extension brace and physiotherapy.");
          if (g("risk")) L.push("Systemic risk factors: check bilateral, renal function, PTH; stop fluoroquinolone.");
          if (!L.length) L.push("Tick findings; always test active straight leg raise.");
          return L;
        });
    }
  });
})();
