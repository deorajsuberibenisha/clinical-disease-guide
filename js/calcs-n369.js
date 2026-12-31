/* N-369 calculators: afecalc, urcalc, uicalc, pptcalc, papcalc. Sources on each page (SMFM AFE 2016, RCOG/GGC uterine rupture, RANZCOG inversion, ATA 2017 postpartum thyroiditis, SfE 2016 apoplexy). */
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
    afecalc(el, U) {
      build(el, U, "Amniotic fluid embolism response", [["ga", "Gestation (weeks)", "e.g. 39"], ["sbp", "Systolic BP (mmHg; 0 if no pulse)", "e.g. 70"], ["spo2", "SpO2 (%)", "e.g. 82"]], [["arrest", "No pulse / cardiac arrest"], ["born", "Baby already delivered"], ["bleed", "Bleeding / oozing (coagulopathy)"], ["seiz", "Seizure"], ["rash", "Rash, wheeze, recent drug (anaphylaxis possible)"]], (v, g) => {
        const w = v("ga"), s = v("sbp"), o = v("spo2"), L = [];
        if (!n(w) || w < 0 || w > 44 || !n(s) || s < 0 || s > 300 || !n(o) || o < 0 || o > 100) return null;
        L.push("Call for help: obstetrics, anaesthesia, ICU, blood bank — activate massive transfusion protocol.");
        if (g("arrest") || s === 0) { L.push("CPR with manual left uterine displacement; adrenaline per ALS."); if (!g("born")) L.push(w >= 20 ? "Resuscitative hysterotomy/caesarean within 5 minutes of arrest (" + w + " weeks)." : "Under 20 weeks: CPR without hysterotomy."); }
        else { if (o < 94) L.push("SpO2 " + o + ": high-flow oxygen; intubate if not improving."); if (s < 90) L.push("SBP " + s + ": noradrenaline ± inotrope; avoid large fluid volumes (right heart failure)."); if (!g("born") && w >= 23) L.push("Expedite delivery once stabilising."); }
        if (g("bleed")) L.push("Coagulopathy: blood products 1:1:1, early fibrinogen replacement, tranexamic acid 1 g IV; treat uterine atony.");
        else L.push("Send FBC, coagulation, fibrinogen now — DIC often follows within minutes.");
        if (g("seiz")) L.push("Seizure: magnesium sulfate (if eclampsia possible) or benzodiazepine.");
        if (g("rash")) L.push("Consider anaphylaxis: adrenaline 0.5 mg IM, stop the suspected drug.");
        return L;
      });
    },
    urcalc(el, U) {
      build(el, U, "Uterine rupture risk and action", [["hr", "Fetal heart rate (bpm)", "e.g. 140"], ["mhr", "Maternal pulse (bpm)", "e.g. 90"]], [["scar", "Previous caesarean or uterine surgery"], ["classical", "Classical/T or J incision"], ["oxy", "Oxytocin or prostaglandin in use"], ["obstr", "Prolonged/obstructed labour"], ["pain", "Scar pain or tenderness between contractions"], ["stop", "Contractions stopped / presenting part receded"], ["bleed", "Vaginal bleeding or haematuria"]], (v, g) => {
        const f = v("hr"), m = v("mhr"), L = [];
        if (!n(f) || f < 0 || f > 250 || !n(m) || m < 20 || m > 250) return null;
        const signs = (f < 110 ? 1 : 0) + (m > 110 ? 1 : 0) + (g("pain") ? 1 : 0) + (g("stop") ? 2 : 0) + (g("bleed") ? 1 : 0);
        if (g("classical")) L.push("Classical/T/J incision: labour not advised — planned caesarean before labour.");
        if (signs >= 2 || (f < 100 && (g("scar") || g("obstr")))) L.push("Suspected uterine rupture: call senior obstetrician + anaesthetist, 2 large IV lines, crossmatch 4 units — immediate laparotomy/category 1 caesarean.");
        else if (signs === 1) L.push("One warning sign: stop oxytocin, continuous CTG, senior review now.");
        else L.push("No warning signs: continue care" + (g("scar") ? " with continuous CTG (scar)." : "."));
        if (g("scar") && g("oxy")) L.push("Scar + oxytocin/prostaglandin: higher rupture risk — careful titration; avoid misoprostol at term.");
        if (g("obstr")) L.push("Obstructed labour: relieve obstruction (caesarean) before rupture occurs.");
        return L;
      });
    },
    uicalc(el, U) {
      build(el, U, "Uterine inversion steps", [["sbp", "Systolic BP (mmHg)", "e.g. 80"], ["min", "Minutes since inversion noticed", "e.g. 5"]], [["plac", "Placenta still attached"], ["tried", "Manual replacement tried and failed"], ["ring", "Tight cervical ring"], ["hydro", "Hydrostatic method tried and failed"], ["back", "Uterus now replaced"]], (v, g) => {
        const s = v("sbp"), t = v("min"), L = [];
        if (!n(s) || s < 0 || s > 300 || !n(t) || t < 0 || t > 1440) return null;
        if (g("back")) return ["Replaced: oxytocin infusion, keep hand in uterus until firm, bimanual compression if bleeding; then remove placenta (manual removal if needed); antibiotics; check Hb."];
        L.push("Call for help; stop oxytocin/uterotonics; 2 large IV lines, fluids, crossmatch" + (s < 90 ? " — SBP " + s + ": shock, give blood." : "."));
        if (!g("tried")) L.push("Johnson manoeuvre now" + (t > 30 ? " (late: ring may tighten — relaxant likely needed)." : ".") + (g("plac") ? " Leave placenta attached." : ""));
        else if (!g("hydro")) L.push((g("ring") ? "Tight ring: GTN (IV or sublingual) or general anaesthesia with volatile agent, then retry manual replacement. " : "") + "Then hydrostatic (O'Sullivan) reduction with warm saline — but not delaying surgery if unstable.");
        else L.push("Conservative methods failed: laparotomy (Huntington or Haultain procedure).");
        return L;
      });
    },
    pptcalc(el, U) {
      build(el, U, "Postpartum thyroid assessment", [["tsh", "TSH (mU/L)", "e.g. 0.05"], ["mo", "Months since delivery", "e.g. 2"]], [["trab", "TRAb positive"], ["eye", "Eye signs (proptosis)"], ["sym", "Bothersome symptoms"], ["bf", "Breastfeeding"], ["preg", "Planning pregnancy within 6 months"]], (v, g) => {
        const t = v("tsh"), m = v("mo"), L = [];
        if (!n(t) || t < 0 || t > 500 || !n(m) || m < 0 || m > 24) return null;
        if (m > 12) L.push("More than 12 months postpartum: consider other thyroid causes.");
        if (t < 0.4) {
          if (g("trab") || g("eye")) L.push("Low TSH with TRAb/eye signs: Graves disease — antithyroid drug (propylthiouracil or carbimazole per lactation advice), endocrinology.");
          else { L.push("Low TSH (" + t + "): thyrotoxic phase of postpartum thyroiditis likely" + (m <= 6 ? " (typical at " + m + " months)." : ".")); L.push(g("sym") ? "Propranolol or metoprolol, lowest effective dose; no antithyroid drugs." : "No treatment needed if mild."); L.push("Repeat TSH/FT4 in 4–8 weeks — watch for hypothyroid phase."); }
        } else if (t > 4.5) {
          L.push("High TSH (" + t + "): hypothyroid phase.");
          L.push(g("sym") || g("bf") || g("preg") || t > 10 ? "Start levothyroxine; try tapering after 6–12 months (not if planning pregnancy)." : "Mild: repeat TSH in 4–8 weeks.");
        } else L.push("TSH normal: repeat if symptoms; yearly TSH if previous thyroiditis.");
        L.push("Screen for postpartum depression.");
        return L;
      });
    },
    papcalc(el, U) {
      build(el, U, "Pituitary apoplexy plan", [["na", "Sodium (mmol/L)", "e.g. 132"], ["gcs", "GCS", "e.g. 15"]], [["head", "Sudden severe headache"], ["acu", "Severely reduced visual acuity"], ["field", "Visual field defect"], ["worse", "Vision or GCS worsening"], ["oph", "Double vision / ptosis"], ["hypo", "Hypotension or vomiting"]], (v, g) => {
        const s = v("na"), c = v("gcs"), L = [];
        if (!n(s) || s < 90 || s > 200 || !n(c) || c < 3 || c > 15) return null;
        L.push("Hydrocortisone 100 mg IV/IM now (do not wait for cortisol), then 50–100 mg 6-hourly; IV fluids.");
        if (s < 135) L.push("Sodium " + s + ": cortisol deficiency/SIADH — steroids first; monitor sodium 6–12-hourly.");
        L.push("Bloods: cortisol, TSH/FT4, prolactin, LH/FSH, IGF-1, glucose, coagulation; MRI pituitary (CT if unavailable).");
        if (g("acu") || g("worse") || c < 15) L.push("Severe/worsening vision or reduced GCS (" + c + "): urgent neurosurgical decompression.");
        else if (g("field") || g("oph")) L.push("Field defect/ophthalmoplegia without severe acuity loss: conservative care with daily formal visual testing; surgery if deteriorating.");
        else L.push("No visual deficit: conservative care; neurosurgical and endocrine review.");
        L.push("Give thyroxine only after steroids; steroid emergency card at discharge.");
        return L;
      });
    }
  });
})();
