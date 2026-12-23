/* N-273 calculators: mtscalc, smacalc, mesentericcalc, slipribcalc, cecscalc. Sources on each page (MTS reviews, SMA syndrome CT criteria, sclerosing mesenteritis reviews, hooking manoeuvre, Pedowitz 1990). */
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
    mtscalc(el, U) {
      build(el, U, "May-Thurner suspicion", [["age", "Age (years)", "e.g. 28"], ["days", "Days since symptom onset (0 if chronic/no DVT)", "e.g. 5"]], [["left", "Left leg affected"], ["ilio", "Iliofemoral (whole leg) DVT"], ["female", "Female"], ["recur", "Recurrent DVT in same leg / despite anticoagulation"], ["chronic", "Chronic left leg swelling, venous claudication or varicosities without DVT"], ["horm", "Oestrogen, pregnancy or postpartum"], ["phleg", "Blue, massively swollen, painful limb (phlegmasia)"], ["bleed", "High bleeding risk"]], (v, g) => {
        const a = v("age"), d = v("days"), L = [];
        if (!n(a) || a < 10 || a > 100 || !n(d) || d < 0 || d > 3650) return null;
        if (g("phleg")) L.push("EMERGENCY: phlegmasia — heparin, urgent vascular/IR for thrombolysis or thrombectomy.");
        const s = ["left", "ilio", "female", "recur", "chronic"].filter(g).length + (a < 50 ? 1 : 0);
        L.push("Features " + s + "/6 → " + (s >= 4 ? "HIGH" : s >= 2 ? "MODERATE" : "LOW") + " suspicion of iliac vein compression.");
        if (s >= 4 || (g("left") && g("ilio"))) L.push("Image iliac veins: CT/MR venography; venography + IVUS (stenosis > 50% area) in specialist centre.");
        if (g("ilio") && d > 0) L.push("Anticoagulate now (LMWH → DOAC/warfarin)." + (d <= 14 && !g("bleed") ? " Severe iliofemoral DVT ≤ 14 days, low bleeding risk: discuss catheter-directed thrombolysis + iliac stenting with venous centre." : ""));
        if (g("recur") || g("chronic")) L.push("Recurrent/chronic symptoms: venous stenting assessment; compression stockings; long-term anticoagulation review.");
        if (g("horm")) L.push("Stop oestrogen-containing contraception; use progestogen-only/IUD; LMWH in pregnancy.");
        return L;
      });
    },
    smacalc(el, U) {
      build(el, U, "SMA syndrome CT helper", [["angle", "Aortomesenteric angle (°)", "e.g. 18"], ["dist", "Aortomesenteric distance (mm)", "e.g. 6"], ["bmi", "BMI (kg/m²)", "e.g. 16"], ["k", "Potassium (mmol/L)", "e.g. 3.1"]], [["dil", "Dilated stomach/D1–D2 with cut-off at D3"], ["wl", "Recent rapid weight loss"], ["spine", "Recent scoliosis surgery or body cast"], ["vomit", "Bilious vomiting / post-prandial pain"], ["ed", "Eating disorder"]], (v, g) => {
        const an = v("angle"), di = v("dist"), b = v("bmi"), k = v("k"), L = [];
        if (!n(an) || an < 1 || an > 120 || !n(di) || di < 1 || di > 60 || !n(b) || b < 8 || b > 60 || !n(k) || k < 1 || k > 8) return null;
        const narrow = an < 25 && di < 10;
        L.push("Angle " + an + "°, distance " + di + " mm: " + (narrow ? "narrow — consistent with SMA syndrome" : an < 25 || di < 10 ? "borderline" : "normal (angle 25–60°, distance 10–28 mm)") + (narrow && g("dil") ? " WITH duodenal obstruction — SMA syndrome likely." : narrow ? " (needs obstruction on imaging + symptoms)." : "."));
        if (narrow && (g("dil") || g("vomit"))) {
          L.push("Plan: NG decompression, IV fluids, correct electrolytes" + (k < 3.5 ? " (K " + k + " — replace; hypokalaemic alkalosis)" : "") + "; nasojejunal feeding past obstruction (PN if not possible); left lateral/prone after meals.");
          if (b < 16 || g("ed")) L.push("BMI " + b + ": HIGH refeeding risk — thiamine before feeding, start slowly, monitor phosphate, K, Mg daily.");
          L.push("Surgery (laparoscopic duodenojejunostomy) if no improvement after 4–6 weeks of nutrition.");
        }
        if (g("spine")) L.push("Post-scoliosis correction/cast: recognise early; NG decompression.");
        return L;
      });
    },
    mesentericcalc(el, U) {
      build(el, U, "Misty mesentery helper", [["node", "Largest mesenteric node short axis (mm)", "e.g. 6"]], [["sym", "Abdominal pain, bloating, fever or weight loss"], ["ring", "Fat ring sign / pseudocapsule present"], ["mass", "Soft-tissue mass, calcification or invasion"], ["cancer", "Known or suspected malignancy"], ["obstr", "Bowel obstruction or ischaemia"], ["igg4", "Raised IgG4 / other IgG4 organ disease"]], (v, g) => {
        const nd = v("node"), L = [];
        if (!n(nd) || nd < 0 || nd > 150) return null;
        const atyp = nd > 10 || g("mass") || !g("ring");
        if (g("obstr")) L.push("Obstruction/ischaemia: surgical referral.");
        if (atyp) L.push("Atypical features (" + [nd > 10 ? "node " + nd + " mm" : "", g("mass") ? "mass/calcification" : "", !g("ring") ? "no fat ring" : ""].filter(Boolean).join(", ") + "): exclude lymphoma, carcinoid/NET, desmoid, carcinomatosis — PET-CT/biopsy, MDT.");
        else L.push("Typical benign appearance (fat ring, small nodes).");
        if (g("cancer")) L.push("Known malignancy: oncology review — may reflect disease activity.");
        if (g("sym") && !atyp) L.push("Symptomatic: prednisolone (e.g. 40 mg tapering) ± tamoxifen 10 mg bd; alternatives colchicine, azathioprine.");
        else if (!g("sym") && !atyp) L.push("Asymptomatic: no treatment; reassure; repeat CT at 6–12 months optional.");
        if (g("igg4")) L.push("IgG4-related: steroids first-line; rituximab if relapsing.");
        return L;
      });
    },
    slipribcalc(el, U) {
      build(el, U, "Slipping rib helper", [["mo", "Duration (months)", "e.g. 8"], ["blocks", "Number of nerve blocks given", "e.g. 0"]], [["hook", "Hooking manoeuvre reproduces pain"], ["click", "Clicking/popping at costal margin"], ["trig", "Triggered by bending, twisting, lifting or coughing"], ["tender", "Point tenderness at ribs 8–10 margin"], ["us", "Dynamic ultrasound shows slipping"], ["red", "Fever, cough, jaundice, weight loss or exertional chest pain"]], (v, g) => {
        const m = v("mo"), b = v("blocks"), L = [];
        if (!n(m) || m < 0 || m > 600 || !n(b) || b < 0 || b > 50) return null;
        if (g("red")) L.push("Red flags: investigate visceral/cardiac/pulmonary causes first.");
        const s = (g("hook") ? 2 : 0) + ["click", "trig", "tender", "us"].filter(g).length;
        L.push("Score " + s + "/6 → slipping rib syndrome " + (s >= 4 ? "LIKELY." : s >= 2 ? "possible." : "unlikely."));
        if (s >= 2) L.push("Explain diagnosis; physiotherapy (posture/core), activity modification, paracetamol/NSAID, heat.");
        if (s >= 4 && m >= 3) L.push(b === 0 ? "Persistent: intercostal nerve block (LA + steroid), diagnostic and therapeutic." : "Recurrent after " + b + " block(s): consider cryoablation or surgical referral (cartilage excision/rib stabilisation).");
        return L;
      });
    },
    cecscalc(el, U) {
      build(el, U, "CECS pressure criteria (Pedowitz)", [["pre", "Pre-exercise pressure (mmHg)", "e.g. 16"], ["p1", "1 min post-exercise (mmHg)", "e.g. 34"], ["p5", "5 min post-exercise (mmHg)", "e.g. 22"]], [["typ", "Predictable exertional pain resolving with rest"], ["bony", "Focal bony tenderness / night pain"], ["vasc", "Pulse change with plantarflexion or claudication"], ["acute", "After trauma, constant severe pain, pain on passive stretch"], ["sport", "Wants to continue high-level sport"]], (v, g) => {
        const a = v("pre"), b = v("p1"), c = v("p5"), L = [];
        if (![a, b, c].every(x => n(x) && x >= 0 && x <= 200)) return null;
        if (g("acute")) { L.push("ACUTE compartment syndrome picture — surgical emergency (fasciotomy); not CECS."); return L; }
        const met = [a >= 15 ? "pre ≥ 15" : "", b >= 30 ? "1-min ≥ 30" : "", c >= 20 ? "5-min ≥ 20" : ""].filter(Boolean);
        L.push(met.length ? "Pedowitz criteria MET (" + met.join(", ") + ") — CECS confirmed" + (g("typ") ? " with typical history." : " (check history fits).") : "Pedowitz criteria not met — reconsider diagnosis.");
        if (g("bony")) L.push("Bony tenderness/night pain: MRI for stress fracture.");
        if (g("vasc")) L.push("Vascular features: popliteal artery entrapment — duplex with provocation, CT/MR angiography.");
        if (met.length) L.push(g("sport") ? "Wants to continue sport: fasciotomy of affected compartments (anterior/lateral best results); trial gait retraining first if feasible." : "Conservative: activity modification, cross-training, forefoot-strike gait retraining, physiotherapy.");
        return L;
      });
    }
  });
})();
