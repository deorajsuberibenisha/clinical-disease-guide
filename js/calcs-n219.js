/* Calculators for batch N-219 (23 Dec 2026): pleuralcalc, lpcalc, accesscalc, spinalcalc, dehiscecalc.
   Sources as named on each page: BTS 2023; ABN/BSH LP; IO reviews; spinal reviews; dehiscence reviews. */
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

    pleuralcalc(el, U) {
      build(el, U, "Pleural fluid: Light's criteria and pH", [["pp", "Pleural protein (g/L)", "e.g. 38"], ["sp", "Serum protein (g/L)", "e.g. 68"], ["pl", "Pleural LDH (U/L)", "e.g. 300"], ["sl", "Serum LDH (U/L)", "e.g. 220"], ["uln", "Serum LDH upper limit normal (U/L)", "e.g. 250"], ["ph", "Pleural pH", "e.g. 7.25"], ["vol", "Volume drained so far (mL)", "e.g. 900"]],
        [["infect", "Parapneumonic / infection suspected"], ["pus", "Frank pus"], ["cough", "Cough / chest tightness during drainage"], ["hf", "On diuretics (heart failure)"]],
        (v, g) => {
          const pp = v("pp"), sp = v("sp"), pl = v("pl"), sl = v("sl"), u = v("uln"), ph = v("ph"), vol = v("vol"), L = [];
          if ([pp, sp].some(x => !isNaN(x) && (x < 0 || x > 150)) || [pl, sl, u].some(x => !isNaN(x) && (x < 0 || x > 20000)) || (!isNaN(ph) && (ph < 6.5 || ph > 8)) || (!isNaN(vol) && (vol < 0 || vol > 10000))) return null;
          if (g("cough") || (!isNaN(vol) && vol >= 1500)) L.push("<b>Stop/clamp drainage — re-expansion pulmonary oedema risk.</b>");
          const c = [];
          if (!isNaN(pp) && !isNaN(sp)) c.push(pp / sp > 0.5);
          if (!isNaN(pl) && !isNaN(sl)) c.push(pl / sl > 0.6);
          if (!isNaN(pl) && !isNaN(u)) c.push(pl > (2 / 3) * u);
          if (c.length) L.push(c.some(Boolean) ? "<b>Exudate</b> (Light's criteria met): infection, malignancy, TB, PE, inflammatory." : "Transudate (Light's not met): heart failure, cirrhosis, nephrotic, hypoalbuminaemia.");
          else if (!isNaN(pp)) L.push(pp > 30 ? "Protein &gt; 30 g/L: probable exudate (apply Light's if 25–35)." : "Protein &lt; 25 g/L: probable transudate.");
          if (g("hf") && c.some(Boolean)) L.push("On diuretics: may be pseudo-exudate — check serum–pleural albumin gradient (&gt; 12 g/L suggests transudate).");
          if (g("pus")) L.push("<b>Empyema: chest drain + antibiotics; consider intrapleural tPA/DNase; thoracic surgery if fails.</b>");
          else if (!isNaN(ph) && g("infect")) L.push(ph < 7.2 ? "<b>pH &lt; 7.2 in parapneumonic effusion: chest drain.</b>" : "pH ≥ 7.2: antibiotics, monitor; drain if worsening.");
          else if (!isNaN(ph) && ph < 7.2) L.push("Low pH: infection, malignancy, TB, rheumatoid, oesophageal rupture.");
          if (!L.length) L.push("Enter pleural and serum protein/LDH.");
          return L;
        });
    },

    lpcalc(el, U) {
      build(el, U, "LP safety check", [["plt", "Platelets (×10⁹/L)", "e.g. 150"], ["inr", "INR", "e.g. 1.1"], ["gcs", "GCS", "e.g. 15"], ["hrs", "Hours since last anticoagulant dose", "e.g. 12"]],
        [["focal", "Focal neurological signs"], ["papill", "Papilloedema"], ["seiz", "Recent seizure"], ["immuno", "Immunocompromised"], ["mening", "Suspected bacterial meningitis"], ["skin", "Infection at LP site"], ["lmwhp", "Prophylactic LMWH"], ["lmwht", "Treatment-dose LMWH"], ["doac", "DOAC (apixaban/rivaroxaban/dabigatran)"], ["asp", "Aspirin only"]],
        (v, g) => {
          const p = v("plt"), i = v("inr"), gc = v("gcs"), h = v("hrs"), L = [];
          if ((!isNaN(p) && (p < 0 || p > 2000)) || (!isNaN(i) && (i < 0.5 || i > 15)) || (!isNaN(gc) && (gc < 3 || gc > 15 || gc % 1)) || (!isNaN(h) && (h < 0 || h > 500))) return null;
          let ok = true;
          if (g("mening")) L.push("<b>Suspected bacterial meningitis: give antibiotics now — do not delay for CT/LP.</b>");
          if (g("focal") || g("papill") || g("seiz") || g("immuno") || (!isNaN(gc) && gc < 13)) { L.push("<b>CT head before LP.</b>"); ok = false; }
          if (g("skin")) { L.push("<b>Local infection: choose another site / do not LP.</b>"); ok = false; }
          if (!isNaN(p)) { if (p < 20) { L.push("<b>Platelets &lt; 20: do not LP without transfusion/haematology.</b>"); ok = false; } else if (p < 40) { L.push("Platelets 20–40: individual risk–benefit decision."); ok = false; } }
          if (!isNaN(i) && i >= 1.5) { L.push("<b>INR ≥ 1.5: correct before LP.</b>"); ok = false; }
          const need = g("lmwht") ? 24 : g("doac") ? 48 : g("lmwhp") ? 12 : 0;
          if (need) { if (isNaN(h) || h < need) { L.push(`<b>Wait until ≥ ${need} h after last dose${g("doac") ? " (48–72 h; longer for dabigatran with renal impairment)" : ""}.</b>`); ok = false; } else L.push(`Anticoagulant timing OK (≥ ${need} h).`); }
          if (g("asp")) L.push("Aspirin: continue, no delay.");
          if (ok && !isNaN(p) && !isNaN(i)) L.push("No contraindication identified: proceed with atraumatic needle, lateral position for opening pressure.");
          if (!L.length) L.push("Enter platelets and INR, tick relevant features.");
          return L;
        });
    },

    accesscalc(el, U) {
      build(el, U, "Emergency vascular access", [["att", "Failed IV attempts", "e.g. 2"], ["sec", "Time spent on IV attempts (seconds)", "e.g. 120"], ["age", "Age (years)", "e.g. 45"]],
        [["arrest", "Cardiac arrest"], ["shock", "Shock needing rapid fluids/blood"], ["conscious", "Patient conscious"], ["tibfx", "Fracture / injury of a leg"], ["armfx", "Fracture / injury of an arm"], ["us", "Ultrasound available"], ["vaso", "Needs vasopressor infusion"]],
        (v, g) => {
          const a = v("att"), s = v("sec"), ag = v("age"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 20)) || (!isNaN(s) && (s < 0 || s > 7200)) || (!isNaN(ag) && (ag < 0 || ag > 120))) return null;
          const child = !isNaN(ag) && ag < 16;
          const ioNow = (g("arrest") && ((!isNaN(a) && a >= 2) || (!isNaN(s) && s > 90))) || (child && !isNaN(a) && a >= 2) || (g("shock") && !isNaN(a) && a >= 3);
          if (ioNow) {
            let site = g("tibfx") && g("armfx") ? "distal femur/sternum (specialist device)" : g("tibfx") ? "proximal humerus" : g("armfx") ? "proximal tibia" : child ? "proximal tibia" : "proximal humerus (faster) or proximal tibia";
            L.push(`<b>Place IO now — site: ${site}.</b>`);
            L.push("Flush 10 mL saline, use pressure bag" + (g("conscious") ? "; lidocaine 2% 20–40 mg IO slowly for pain (0.5 mg/kg in children)." : "."));
          } else if (g("us") && !isNaN(a) && a >= 2) L.push("Difficult access: ultrasound-guided peripheral IV (long catheter).");
          else L.push("Peripheral IV: short large-bore (14–16G) for resuscitation." + (g("arrest") ? " Move to IO if not achieved within 90 s / 2–3 attempts." : ""));
          if (g("vaso")) L.push("Vasopressors: central line when feasible (peripheral/IO short-term acceptable).");
          L.push("Replace IO within 24 h; watch for extravasation/compartment syndrome.");
          return L;
        });
    },

    spinalcalc(el, U) {
      build(el, U, "Spinal anaesthesia safety and complications", [["plt", "Platelets (×10⁹/L)", "e.g. 120"], ["hrs", "Hours since last anticoagulant dose", "e.g. 14"], ["sbp", "Systolic BP after spinal (mmHg)", "e.g. 85"], ["base", "Baseline systolic BP (mmHg)", "e.g. 120"], ["hr", "Heart rate (/min)", "e.g. 50"], ["blk", "Hours since spinal with dense block", "e.g. 3"]],
        [["lmwhp", "Prophylactic LMWH"], ["lmwht", "Treatment LMWH"], ["doac", "DOAC"], ["arm", "Arm weakness / dyspnoea / difficulty speaking"], ["back", "New severe back pain or worsening leg weakness"], ["headache", "Positional headache after"], ["obs", "Obstetric"]],
        (v, g) => {
          const p = v("plt"), h = v("hrs"), s = v("sbp"), b = v("base"), hr = v("hr"), bl = v("blk"), L = [];
          if ((!isNaN(p) && (p < 0 || p > 2000)) || (!isNaN(h) && (h < 0 || h > 500)) || [s, b].some(x => !isNaN(x) && (x < 30 || x > 260)) || (!isNaN(hr) && (hr < 20 || hr > 220)) || (!isNaN(bl) && (bl < 0 || bl > 72))) return null;
          if (!isNaN(p)) L.push(p < (g("obs") ? 70 : 80) ? "<b>Platelets low for neuraxial block — senior/haematology decision (obstetric ≥ 70 often accepted).</b>" : "Platelets acceptable.");
          const need = g("lmwht") ? 24 : g("doac") ? 72 : g("lmwhp") ? 12 : 0;
          if (need) L.push(!isNaN(h) && h >= need ? `Anticoagulant interval OK (≥ ${need} h).` : `<b>Wait ≥ ${need} h after last dose (${g("doac") ? "DOAC 72 h typical" : "LMWH"}).</b>`);
          if (g("arm")) L.push("<b>High/total spinal: oxygen, support airway/ventilation (intubate if needed), vasopressors, atropine, left uterine displacement if pregnant.</b>");
          if (!isNaN(s)) { const drop = !isNaN(b) ? (b - s) / b * 100 : NaN; if (s < 90 || drop >= 20) L.push(`<b>Hypotension${!isNaN(drop) ? " (" + drop.toFixed(0) + "% fall)" : ""}: phenylephrine (ephedrine if bradycardic), fluids, uterine displacement.</b>`); }
          if (!isNaN(hr) && hr < 50) L.push("Bradycardia: atropine; consider high block.");
          if (g("back") || (!isNaN(bl) && bl > 6)) L.push("<b>Prolonged/worsening block or back pain: suspect spinal haematoma — emergency MRI, neurosurgery (decompress within 8 h).</b>");
          if (g("headache")) L.push("Positional headache: PDPH — fluids, caffeine, analgesia; epidural blood patch if severe/persistent.");
          if (!L.length) L.push("Enter platelets / BP or tick features.");
          return L;
        });
    },

    dehiscecalc(el, U) {
      build(el, U, "Abdominal wound dehiscence risk and action", [["alb", "Albumin (g/L)", "e.g. 28"], ["age", "Age (years)", "e.g. 70"], ["pod", "Postoperative day", "e.g. 6"]],
        [["emerg", "Emergency surgery"], ["cancer", "Malignancy"], ["steroid", "Steroids / chemotherapy"], ["ssi", "Wound infection"], ["cough", "Chronic cough / COPD"], ["obese", "Obesity"], ["ascites", "Ascites / distension / ileus"], ["smoke", "Smoker / diabetes"], ["pink", "Salmon-pink wound discharge"], ["evisc", "Bowel visible"]],
        (v, g) => {
          const al = v("alb"), a = v("age"), d = v("pod"), L = [];
          if ((!isNaN(al) && (al < 5 || al > 60)) || (!isNaN(a) && (a < 0 || a > 110)) || (!isNaN(d) && (d < 0 || d > 60))) return null;
          if (g("evisc")) { L.push("<b>Evisceration: cover with warm saline-soaked sterile packs, supine knees flexed, analgesia, IV fluids, antibiotics, NBM — urgent theatre.</b>"); return L; }
          const rf = ["emerg", "cancer", "steroid", "ssi", "cough", "obese", "ascites", "smoke"].filter(g).length + (!isNaN(al) && al < 30 ? 1 : 0) + (!isNaN(a) && a >= 65 ? 1 : 0);
          L.push(`${rf} risk factor${rf === 1 ? "" : "s"} — ${rf >= 5 ? "<b>high risk</b>" : rf >= 3 ? "moderate risk" : "lower risk"}.`);
          if (g("pink")) L.push("<b>Salmon-pink discharge" + (!isNaN(d) && d >= 4 && d <= 14 ? " in the typical window" : "") + ": examine fascia, senior review, CT for collection/leak.</b>");
          if (rf >= 3) L.push("Reduce: treat cough/ileus, nutrition support, SSI care, abdominal binder; consider prophylactic mesh/small-bites closure at surgery.");
          return L;
        });
    }
  });
})();
