/* Calculators for batch N-211 (23 Dec 2026): pelviccalc, vcfcalc, humcalc, femcalc, tibcalc.
   Sources as named on each page: pelvic haemorrhage reviews; NICE TA279; PROFHER; paediatric femur reviews; BOAST-4. */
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

    pelviccalc(el, U) {
      build(el, U, "Pelvic injury priorities", [["sbp", "Systolic BP (mmHg)", "e.g. 85"], ["hr", "Heart rate (/min)", "e.g. 125"], ["age", "Age (years)", "e.g. 40"], ["hrs", "Hours since injury", "e.g. 1"]],
        [["high", "High-energy mechanism"], ["binder", "Binder already applied (at trochanters)"], ["resp", "Responds to 1–2 units blood"], ["ir", "Interventional radiology available now"], ["meatal", "Blood at urethral meatus / high-riding prostate"], ["openpr", "Blood on PR/PV or perineal wound"], ["lowfall", "Low-energy fall in older person, pubic rami only"]],
        (v, g) => {
          const s = v("sbp"), h = v("hr"), a = v("age"), t = v("hrs"), L = [];
          if ((!isNaN(s) && (s < 20 || s > 250)) || (!isNaN(h) && (h < 20 || h > 250)) || (!isNaN(a) && (a < 0 || a > 110)) || (!isNaN(t) && (t < 0 || t > 72))) return null;
          if (g("lowfall") && !g("high")) { L.push("Low-energy rami fracture: analgesia, early mobilisation, falls and osteoporosis assessment; CT/MRI if sacral pain (insufficiency fracture)."); return L; }
          const shock = (!isNaN(s) && s < 90) || (!isNaN(h) && h > 120);
          if (shock) L.push("<b>Shock: activate major haemorrhage protocol.</b>");
          if (!g("binder") && (g("high") || shock)) L.push("<b>Apply pelvic binder centred over greater trochanters now.</b>");
          if (shock || g("high")) L.push(!isNaN(t) && t > 3 ? "TXA not indicated &gt; 3 h after injury." : "Tranexamic acid 1 g IV + 1 g over 8 h.");
          if (shock && !g("resp")) L.push(g("ir") ? "<b>Non-responder: angioembolisation (or preperitoneal packing + ex-fix if faster).</b>" : "<b>Non-responder, no IR: preperitoneal packing + external fixation; laparotomy if FAST positive.</b>");
          else if (shock) L.push("Transient/responder: CT with contrast, plan haemorrhage control.");
          if (g("meatal")) L.push("<b>Suspected urethral injury: no blind catheter — retrograde urethrogram/urology.</b>");
          if (g("openpr")) L.push("<b>Possible open pelvic fracture: antibiotics, surgical team, consider diverting colostomy.</b>");
          L.push("VTE prophylaxis once bleeding controlled.");
          return L;
        });
    },

    vcfcalc(el, U) {
      build(el, U, "Vertebral compression fracture helper", [["age", "Age (years)", "e.g. 74"], ["level", "Fracture level (T1–T12 = 1–12, L1–L5 = 13–17)", "e.g. 12"], ["wks", "Weeks since pain onset", "e.g. 3"], ["vas", "Pain score (0–10) on optimal analgesia", "e.g. 8"]],
        [["ca", "Cancer history / weight loss"], ["fever", "Fever / IV drug use / immunosuppression"], ["neuro", "Neurological deficit"], ["steroid", "Long-term glucocorticoids"], ["trauma", "Major trauma"], ["prev", "Previous fragility fracture"]],
        (v, g) => {
          const a = v("age"), lv = v("level"), w = v("wks"), p = v("vas"), L = [];
          if ((!isNaN(a) && (a < 10 || a > 110)) || (!isNaN(lv) && (lv < 1 || lv > 17 || lv % 1)) || (!isNaN(w) && (w < 0 || w > 520)) || (!isNaN(p) && (p < 0 || p > 10))) return null;
          const flags = [];
          if (!isNaN(a) && a < 50) flags.push("age &lt; 50");
          if (!isNaN(lv) && lv < 4) flags.push("level above T4");
          if (g("ca")) flags.push("cancer/weight loss");
          if (g("fever")) flags.push("infection risk");
          if (g("neuro")) flags.push("neurological deficit");
          if (flags.length) L.push(`<b>Red flags (${flags.join(", ")}): MRI and work-up for malignancy/infection${g("neuro") ? "; urgent MRI for cord compression" : ""}.</b>`);
          if (g("trauma")) L.push("Major trauma: spinal injury pathway (CT).");
          L.push("Bloods: FBC, ESR/CRP, calcium, ALP, U&E, SPEP/FLC, vitamin D, TSH.");
          L.push("Analgesia (paracetamol ± short NSAID ± opioid with laxative), mobilise, physiotherapy.");
          L.push((g("steroid") || g("prev")) ? "<b>High fracture risk: start bone protection now (bisphosphonate; consider teriparatide for multiple fractures).</b>" : "Start bone protection (bisphosphonate) with calcium + vitamin D.");
          if (!isNaN(p) && p >= 7 && !isNaN(w) && w >= 3 && w <= 52 && !flags.length) L.push("Severe ongoing pain from recent unhealed fracture: MDT discussion for vertebroplasty/kyphoplasty (NICE TA279) — confirm level on MRI.");
          return L;
        });
    },

    humcalc(el, U) {
      build(el, U, "Humerus fracture helper", [["age", "Age (years)", "e.g. 72"], ["disp", "Displacement (mm)", "e.g. 12"], ["ang", "Angulation (degrees)", "e.g. 30"], ["parts", "Number of Neer parts (1–4)", "e.g. 2"]],
        [["shaft", "Shaft fracture (not proximal)"], ["disloc", "Fracture-dislocation / head-split"], ["open", "Open fracture"], ["vasc", "Absent radial pulse / vascular injury"], ["radial", "Wrist drop (radial nerve)"], ["axill", "Reduced sensation regimental badge (axillary)"], ["path", "Pathological fracture suspected"], ["frail", "Frail / low demand"]],
        (v, g) => {
          const a = v("age"), d = v("disp"), an = v("ang"), p = v("parts"), L = [];
          if ((!isNaN(a) && (a < 10 || a > 110)) || (!isNaN(d) && (d < 0 || d > 100)) || (!isNaN(an) && (an < 0 || an > 180)) || (!isNaN(p) && (p < 1 || p > 4 || p % 1))) return null;
          if (g("open") || g("vasc")) L.push("<b>Open fracture or vascular injury: urgent surgery; antibiotics/tetanus if open.</b>");
          if (g("path")) L.push("Pathological fracture: metastasis/myeloma work-up before fixation.");
          if (g("shaft")) {
            L.push("Shaft: U-slab/hanging cast then functional brace; fix if open, vascular, floating elbow, polytrauma, pathological or failed bracing.");
            if (g("radial")) L.push("Radial nerve palsy: wrist splint, physio; most recover — EMG if no recovery at 3–4 months; explore if open/after manipulation.");
          } else {
            const displaced = (!isNaN(d) && d > 10) || (!isNaN(an) && an >= 45);
            L.push(`Neer: ${displaced ? "displaced" : "minimally displaced (1-part)"}${!isNaN(p) ? ", " + p + "-part" : ""}.`);
            if (g("disloc")) L.push("<b>Fracture-dislocation/head-split: urgent orthopaedics (fixation or arthroplasty).</b>");
            else if (!displaced || g("frail") || (p <= 2)) L.push("Sling, analgesia, pendulum exercises at 1–2 weeks, physiotherapy (PROFHER: surgery no better for displaced surgical neck fractures).");
            else L.push((!isNaN(a) && a >= 65) ? "3–4-part in older adult: discuss sling vs reverse shoulder arthroplasty." : "Displaced 3–4-part in younger patient: consider fixation.");
            if (g("axill")) L.push("Axillary nerve deficit: document; usually neurapraxia.");
          }
          if (!isNaN(a) && a >= 50) L.push("Fragility fracture: osteoporosis assessment and treatment.");
          return L;
        });
    },

    femcalc(el, U) {
      build(el, U, "Femoral shaft fracture helper", [["age", "Age (years; months ÷ 12)", "e.g. 30"], ["wt", "Weight (kg)", "e.g. 65"], ["sbp", "Systolic BP (mmHg)", "e.g. 110"], ["lac", "Lactate (mmol/L)", "e.g. 2.5"]],
        [["open", "Open fracture"], ["poly", "Polytrauma (chest/head/abdomen)"], ["walk", "Child not yet walking"], ["bisph", "Long-term bisphosphonate / prodromal thigh pain"], ["low", "Low-energy fracture"], ["hypox", "Hypoxia / confusion / petechiae"]],
        (v, g) => {
          const a = v("age"), w = v("wt"), s = v("sbp"), lc = v("lac"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 110)) || (!isNaN(w) && (w < 2 || w > 250)) || (!isNaN(s) && (s < 20 || s > 250)) || (!isNaN(lc) && (lc < 0 || lc > 30))) return null;
          if (g("hypox")) L.push("<b>Hypoxia/confusion/petechiae: fat embolism syndrome — oxygen, supportive care, exclude PE/head injury.</b>");
          if (g("open")) L.push("<b>Open: antibiotics within 1 h, tetanus, wound photo and dressing.</b>");
          if (!isNaN(a) && a < 16) {
            if (g("walk") || a < 1) L.push("<b>Non-ambulant child: assess for non-accidental injury.</b>");
            L.push(a < 0.5 ? "Age &lt; 6 months: Pavlik harness." : a < 5 ? "Age 6 months–5 years: spica cast (early)." : a < 11 && (isNaN(w) || w < 49) ? "Age ~5–11 (&lt; 49 kg): flexible intramedullary nails." : "Adolescent/heavier: rigid IM nail or plate.");
            return L;
          }
          L.push("Analgesia: fascia iliaca/femoral nerve block; traction splint if isolated closed fracture.");
          const unstable = (!isNaN(s) && s < 90) || (!isNaN(lc) && lc >= 4) || g("poly");
          L.push(unstable ? "<b>Unstable/polytrauma: damage control external fixation; resuscitate (expect 1–1.5 L loss).</b>" : "Stable: reamed intramedullary nailing ideally within 24 h.");
          if (g("bisph") || g("low")) L.push("Low-energy/bisphosphonate: atypical or pathological fracture — image contralateral femur, stop bisphosphonate, metastasis screen.");
          L.push("Image ipsilateral femoral neck; VTE prophylaxis.");
          return L;
        });
    },

    tibcalc(el, U) {
      build(el, U, "Tibial fracture: compartment and open-fracture check", [["dbp", "Diastolic BP (mmHg)", "e.g. 70"], ["icp", "Compartment pressure (mmHg)", "e.g. 45"], ["hrs", "Hours since injury", "e.g. 2"]],
        [["open", "Open fracture"], ["contam", "Heavy contamination (farm/sewage)"], ["vasc", "Vascular compromise"], ["abx", "Antibiotics already given"], ["pain", "Pain out of proportion / on passive toe stretch"], ["gross", "Gustilo III (extensive soft tissue loss)"], ["stable", "Stable low-energy, minimally displaced"]],
        (v, g) => {
          const d = v("dbp"), p = v("icp"), h = v("hrs"), L = [];
          if ((!isNaN(d) && (d < 10 || d > 160)) || (!isNaN(p) && (p < 0 || p > 150)) || (!isNaN(h) && (h < 0 || h > 240))) return null;
          if (!isNaN(d) && !isNaN(p)) { const dp = d - p; L.push(dp < 30 ? `<b>ΔP = ${dp} mmHg (&lt; 30): compartment syndrome — urgent fasciotomy.</b>` : `ΔP = ${dp} mmHg (≥ 30): repeat measurements if concern persists.`); }
          else if (g("pain")) L.push("<b>Clinical compartment syndrome features: measure pressure / urgent fasciotomy; remove tight casts.</b>");
          if (g("open")) {
            L.push(g("abx") ? "Antibiotics given." : `<b>Give IV antibiotics now (cefazolin or co-amoxiclav${g("gross") ? " + gentamicin" : ""}) — target &lt; 1 h from injury.</b>`);
            L.push("Tetanus prophylaxis; photograph wound; saline-soaked dressing; splint; no ED washout.");
            const imm = g("contam") || g("vasc");
            L.push(imm ? "<b>Immediate debridement (heavy contamination/vascular compromise).</b>" : `Debridement within 12 h${!isNaN(h) ? " — " + Math.max(0, 12 - h).toFixed(0) + " h remaining" : ""}; soft-tissue cover within 72 h (orthoplastic).`);
          }
          if (g("vasc")) L.push("<b>Vascular injury: vascular surgery, shunt, then fixation.</b>");
          L.push(g("stable") && !g("open") ? "Stable low-energy: long-leg cast → functional brace." : "Definitive: reamed IM nail (ex-fix for damage control/severe soft tissue).");
          return L;
        });
    }
  });
})();
