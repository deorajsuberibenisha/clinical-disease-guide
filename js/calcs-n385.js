/* N-385 calculators: blastcalc, gswcalc, degcalc, amputcalc, hpicalc. Sources on each page (CDC blast facts, GSW SNOM series, Morel-Lavallee reviews, replantation reviews, HPI reviews). */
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
    blastcalc(el, U) {
      build(el, U, "Blast casualty assessment", [["dist", "Distance from explosion (metres)", "e.g. 5"], ["spo2", "SpO₂ on air (%)", "e.g. 96"]], [["conf", "Confined space"], ["tm", "Perforated eardrum"], ["resp", "Dyspnoea, cough, haemoptysis or chest pain"], ["abd", "Abdominal pain"], ["neuro", "Neurological signs (stroke-like, confusion)"], ["frag", "Penetrating fragment wounds"], ["bleed", "Catastrophic bleeding"], ["burn", "Burns or crush"]], (v, g) => {
        const d = v("dist"), s = v("spo2"), L = [];
        if (!n(d) || d < 0 || d > 5000 || !n(s) || s < 40 || s > 100) return null;
        if (g("bleed")) L.push("Catastrophic haemorrhage first: tourniquet/packing, then ABCDE; TXA within 3 h.");
        if (g("resp") || s < 94) L.push("Suspect blast lung: oxygen, CXR, cautious fluids, admit; drain pneumothorax before ventilation/transfer.");
        if (g("neuro")) L.push("Possible air embolism or TBI: high-flow oxygen, left lateral position, CT head; hyperbaric if available.");
        if (g("abd")) L.push("Abdominal pain: bowel injury may be delayed — FAST/CT, serial exams.");
        if (g("frag")) L.push("Fragments: X-ray, debridement, leave contaminated wounds open; antibiotics and tetanus.");
        if (g("burn")) L.push("Burns/crush: burns protocol, CK, urine output, compartment checks.");
        if (g("tm")) L.push("Perforated eardrum: not alone a marker of hidden injury but examine fully; ENT/audiology follow-up.");
        const highRisk = g("conf") || d < 10;
        if (!g("resp") && s >= 94 && !g("abd") && !g("neuro")) L.push(highRisk ? "Close-range/confined exposure: observe at least 6 hours, repeat SpO₂ and exam; warn about delayed breathlessness (up to 48 h)." : "Low risk if examination normal: observe 4–6 hours, safety-net advice.");
        L.push("Tetanus prophylaxis for all wounds; screen for acute stress later.");
        return L;
      });
    },
    gswcalc(el, U) {
      build(el, U, "Gunshot wound disposition", [["sbp", "Systolic BP (mmHg)", "e.g. 110"], ["hr", "Heart rate (/min)", "e.g. 100"]], [["torso", "Torso wound (neck, chest, abdomen, back)"], ["perit", "Peritonitis or evisceration"], ["hard", "Vascular hard sign in limb"], ["chest", "Chest wound with haemothorax"], ["frac", "Fracture"], ["pellet", "Low-energy pellet/air gun only"]], (v, g) => {
        const sb = v("sbp"), h = v("hr"), L = [];
        if (!n(sb) || sb < 0 || sb > 260 || !n(h) || h < 0 || h > 250) return null;
        const unstable = sb < 90 || h > 120;
        if (unstable) L.push("Unstable (SBP " + sb + ", HR " + h + "): haemorrhage control, massive transfusion, TXA, permissive hypotension — " + (g("torso") ? "theatre now." : "find source."));
        if (g("torso") && (g("perit") || unstable)) L.push("Torso wound with instability/peritonitis/evisceration: laparotomy/thoracotomy.");
        else if (g("torso")) L.push("Stable torso wound: CT trajectory; selective non-operative management only with serial exams in a trauma centre.");
        if (g("chest")) L.push("Haemothorax: chest drain; theatre if > 1500 mL initially or ongoing bleeding.");
        if (g("hard")) L.push("Vascular hard sign: direct to surgery/vascular repair.");
        if (g("frac")) L.push("Fracture: cefazolin early, debridement, orthopaedics.");
        if (g("pellet") && !g("torso") && !g("hard") && !unstable) L.push("Low-energy limb pellet: X-ray, irrigate, leave open/dress, pellet usually left; outpatient review.");
        L.push("Tetanus; document wounds without labelling entry/exit; police reporting per law.");
        return L;
      });
    },
    degcalc(el, U) {
      build(el, U, "Degloving management", [["vol", "Closed collection volume (mL; 0 if open injury)", "e.g. 40"], ["days", "Days since injury", "e.g. 3"]], [["open", "Open flap/avulsion"], ["pale", "Flap pale, no dermal bleeding or capillary refill"], ["frac", "Underlying fracture needing fixation"], ["inf", "Signs of infection"], ["recur", "Recurred after aspiration"], ["ring", "Ring avulsion"]], (v, g) => {
        const m = v("vol"), d = v("days"), L = [];
        if (!n(m) || m < 0 || m > 5000 || !n(d) || d < 0 || d > 3650) return null;
        if (g("ring")) L.push("Ring avulsion: urgent hand surgeon (revascularisation vs amputation).");
        if (g("open")) {
          L.push(g("pale") ? "Non-viable flap: debride, defat and reapply as full-thickness graft or split skin graft; NPWT." : "Flap appears viable: irrigate, debride edges, loose reapproximation without tension; re-inspect in 24–48 h.");
          L.push("Antibiotics, tetanus; check for fracture, compartment syndrome, vascular injury.");
          return L;
        }
        if (m === 0) { L.push("Confirm collection by ultrasound/MRI."); return L; }
        if (g("inf") || g("frac")) L.push("Infection or planned fixation: surgical drainage/debridement (before or at fracture fixation).");
        else if (m < 50 && !g("recur")) L.push("Small closed lesion (" + m + " mL): compression bandage ± serial aspiration; ultrasound review.");
        else L.push("Large/recurrent lesion: surgical drainage with drains, or sclerodesis; consider pseudocapsule excision if chronic.");
        if (d > 30) L.push("Chronic lesion: MRI for pseudocapsule.");
        return L;
      });
    },
    amputcalc(el, U) {
      build(el, U, "Replantation suitability", [["age", "Age (years)", "e.g. 28"], ["hrs", "Hours since injury", "e.g. 3"]], [["thumb", "Thumb"], ["multi", "Multiple digits"], ["distal", "Single digit distal to FDS insertion (beyond PIP)"], ["hand", "Hand, wrist or forearm level"], ["arm", "Proximal limb (with muscle)"], ["cold", "Part cooled correctly"], ["crush", "Severely crushed/mangled or contaminated"], ["life", "Life-threatening other injuries"], ["frozen", "Part frozen or in non-physiological fluid"]], (v, g) => {
        const a = v("age"), h = v("hrs"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(h) || h < 0 || h > 200) return null;
        if (g("life")) { L.push("Life first: resuscitate; replantation contraindicated now."); return L; }
        const lim = g("arm") ? (g("cold") ? 12 : 6) : (g("cold") ? 24 : 12);
        const ind = g("thumb") || g("multi") || g("distal") || g("hand") || g("arm") || a < 16;
        if (g("crush") || g("frozen")) L.push("Crushed/contaminated/frozen part: replantation unlikely — debride, terminalise preserving length.");
        else if (h > lim) L.push("Ischaemia " + h + " h exceeds about " + lim + " h for this part — replantation unlikely; discuss with centre.");
        else if (ind) L.push("Replantation indicated" + (a < 16 ? " (child)" : "") + " — call replant centre now; ischaemia " + h + " h of about " + lim + " h tolerance.");
        else L.push("Single digit proximal to FDS: replantation debated — discuss with hand surgeon.");
        if (!g("cold")) L.push("Cool the part: saline gauze, sealed bag, bag in ice-water (no direct ice).");
        L.push("Stump: pressure, elevate; antibiotics, tetanus, X-ray part and stump.");
        return L;
      });
    },
    hpicalc(el, U) {
      build(el, U, "Injection injury urgency", [["hrs", "Hours since injury", "e.g. 2"]], [["paint", "Paint or solvent"], ["grease", "Grease, oil or hydraulic fluid"], ["air", "Air or water only"], ["swell", "Swelling, pallor or severe pain"], ["numb", "Numbness or capillary refill > 2 s"]], (v, g) => {
        const h = v("hrs"), L = [];
        if (!n(h) || h < 0 || h > 500) return null;
        if (g("air") && !g("paint") && !g("grease")) {
          L.push(g("swell") || g("numb") ? "Air/water with swelling or ischaemia: surgical review — may need decompression." : "Air/water, no swelling: observe 6–12 h, elevate; review if pain increases.");
          return L;
        }
        L.push("SURGICAL EMERGENCY: hand surgeon for exploration and debridement in theatre" + (h >= 6 ? " — already ≥ 6 h, amputation risk higher; go now." : " within 6 h."));
        if (g("paint")) L.push("Paint/solvent: highest amputation risk (up to 50–80%).");
        if (g("numb")) L.push("Ischaemic signs: compartment/tendon sheath decompression urgently.");
        L.push("Do not squeeze or ice; elevate, splint; no digital ring block; X-ray; antibiotics and tetanus.");
        return L;
      });
    }
  });
})();
