/* N-471 calculators: cervradcalc, pneumomedcalc, mediastinitiscalc. Sources are on each page. */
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
  const bad = (x, lo, hi) => n(x) && (x < lo || x > hi);
  const mg = x => Math.round(x).toLocaleString("en-US");
  const gm = x => String(Math.round(x / 10) / 100);
  const mismatch = (a, w) => n(a) && n(w) && ((a >= 16 && w < 25) || (a >= 10 && w < 12) || (a >= 2 && w < 6) || (a >= 2 / 12 && w < 2) || (a < 1 && w > 16) || (a < 2 && w > 25) || (a < 5 && w > 40) || (a < 10 && w > 90));

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
    cervradcalc(el, U) {
      build(el, U, "Arm pain from the neck: root and next step", [["age", "Age (years)", "e.g. 46"], ["wk", "Weeks of symptoms", "e.g. 2"], ["pw", "Weakest power, 0 to 5", "e.g. 4"]], [
        ["cord", "Clumsy hands, unsteady walk, brisk reflexes or Hoffmann sign"], ["blad", "New bladder or bowel trouble, or weak legs"], ["inf", "Fever, injection drug use, weak immunity or TB"], ["ca", "Cancer history, weight loss or night pain"], ["inj", "Recent injury"], ["worse", "Weakness is getting worse"], ["chest", "Chest pain, sweating or breathlessness"],
        ["c5", "Weak arm lift to the side (C5)"], ["c6", "Weak wrist lift, or lost brachioradialis reflex (C6)"], ["c7", "Weak elbow straightening, or lost triceps reflex (C7)"], ["c8", "Weak finger grip (C8)"], ["t1", "Weak finger spreading (T1)"]],
        (v, g) => {
          const a = v("age"), w = v("wk"), p = v("pw"), L = [];
          if (bad(a, 1, 110) || bad(w, 0, 2000) || bad(p, 0, 5)) return null;
          const roots = ["c5", "c6", "c7", "c8", "t1"].filter(g).map(x => x.toUpperCase());
          const red = ["cord", "blad", "inf", "ca", "inj", "worse", "chest"].some(g);
          if (g("chest")) L.push("<b>ECG now.</b> Rule out a heart attack before neck tests.");
          if (g("cord") || g("blad")) L.push("<b>Possible cord pressure: emergency.</b> Protect the neck. Same-day call and referral for MRI.");
          if (g("inf")) L.push("<b>Possible spine infection:</b> ESR, CRP, cultures and urgent MRI, same day if feverish or weak.");
          if (g("ca")) L.push("<b>Possible tumour:</b> urgent MRI.");
          if (g("inj")) L.push("<b>Injury:</b> protect the neck and take pictures before any neck movement test.");
          if (g("worse") || (n(p) && p < 3)) L.push("<b>Important weakness:</b> MRI and a surgeon's opinion within days.");
          if (roots.length === 1) L.push("The signs fit the <b>" + roots[0] + "</b> root. Check that the pain side and any scan agree.");
          if (roots.length > 1) L.push("Signs at more than one root (" + roots.join(", ") + "). Think of the cord, the nerve plexus or a nerve in the arm. Ask a specialist.");
          if (n(a) && a < 18) L.push("Rare under 18 years. Refer for a cause; do not treat as simple wear.");
          if (!n(a) || !n(w) || !n(p)) L.push("Enter age, weeks of symptoms and the weakest power, after testing arms and legs. Nothing ticked does not mean low risk.");
          else if (!red && p >= 3 && a >= 18) {
            if (p <= 3) L.push("<b>Clear weakness:</b> review within 2 weeks, sooner if possible, and plan MRI. Any drop in power means urgent MRI.");
            else if (roots.length > 1) L.push("Do not treat as simple root pain until a specialist has advised.");
            else if (w < 4) L.push("No red flag ticked. Treat, keep moving, and check power again in 1–2 weeks. No scan yet.");
            else if (w <= 12) L.push("If it is not clearly better, plan MRI and a specialist opinion.");
            else L.push("Over 12 weeks: if pain or weakness still limits life, MRI and a specialist opinion are due.");
            if (p < 5) L.push("Weakness is present. Write the root, side and grade. Return the same day if it gets worse.");
          }
          return L;
        });
    },
    pneumomedcalc(el, U) {
      build(el, U, "Air in the middle of the chest: how worried should I be?", [["age", "Age (years)", "e.g. 17"], ["spo", "Oxygen level on air (%)", "e.g. 97"], ["sbp", "Upper blood pressure (mmHg)", "e.g. 118"]], [
        ["vom", "Hard vomiting or retching before the pain"], ["sw", "Trouble or pain on swallowing"], ["fev", "Fever or high white count"], ["scope", "Recent scope, tube, swallowed bone, battery or corrosive"], ["inj", "Chest or neck injury"], ["fluid", "Fluid in the chest on film or CT"], ["ptx", "Pneumothorax seen or one side quiet"], ["belly", "Belly pain"], ["vent", "On a ventilator or mask pressure"], ["veins", "Full neck veins, loud breathing or drowsy"], ["dive", "After a dive"], ["asth", "Asthma attack now"], ["ok", "I have asked and checked all the points above"]],
        (v, g) => {
          const a = v("age"), o = v("spo"), s = v("sbp"), L = [];
          if (bad(a, 0, 110) || bad(o, 30, 100) || bad(s, 30, 260)) return null;
          const low = n(s) && s < (!n(a) ? 70 : a < 1 / 12 ? 60 : a < 1 ? 70 : a < 10 ? 70 + 2 * a : 90);
          const crit = low || g("veins");
          const tear = ["vom", "sw", "fev", "scope", "inj", "fluid"].some(g) || (g("belly") && n(a) && a > 40);
          if (crit) L.push("<b>Critical.</b> Oxygen and senior help. Look for a tension pneumothorax first and release it. Then think of tension from this air: surgeon now.");
          if (n(o) && o < 92) L.push("<b>Low oxygen.</b> Give oxygen and look for pneumothorax, asthma, pneumonia or altitude lung swelling.");
          if (g("dive")) L.push("<b>After a dive:</b> 100% oxygen. Any nerve sign is a gas bubble in the brain until shown otherwise: call a diving unit.");
          if (tear) L.push("<b>A torn gullet or airway is possible.</b> Nothing by mouth, antibiotic in the first hour, CT with swallowed contrast, and a surgeon the same day.");
          if (g("vent")) L.push("Check tube and both lungs. Lower pressure and breath size. Drain a pneumothorax.");
          if (g("ptx")) L.push("Treat the pneumothorax by the rules for age.");
          if (g("asth")) L.push("Treat the asthma fully. Avoid mask pressure if possible.");
          if (g("belly") && !tear) L.push("Belly pain: look for another cause and keep a low limit for CT.");
          if (n(a) && a < 1) L.push("Baby: discuss with the newborn or children's unit. Look for a pneumothorax.");
          if (n(a) && a >= 1 && a < 6) L.push("Under 6 years: look for asthma, a lung infection or something breathed in before calling it harmless. Discuss with the children's doctor.");
          if (!n(a) || !n(o) || !n(s) || !g("ok")) L.push("Enter age, oxygen level and blood pressure, ask about each point, then tick the last box. Until then this tool cannot call it low risk.");
          else if (!crit && !tear && o >= 94 && a >= 6 && !["vent", "ptx", "dive", "asth", "belly"].some(g)) L.push("No danger sign entered. Pain relief and some hours of watching. No routine CT, swallow study or antibiotic. Return at once if worse.");
          else if (!crit && !tear) L.push("Keep in hospital and watch. Repeat the film if worse.");
          return L;
        });
    },
    mediastinitiscalc(el, U) {
      build(el, U, "Suspected mediastinitis: first steps and first doses", [["age", "Age (years)", "e.g. 52"], ["wt", "Weight (kg)", "e.g. 60"]], [
        ["air", "Noisy breathing, drooling, muffled voice or cannot lie flat"], ["shock", "Low blood pressure, confusion or cold skin"], ["neck", "Tooth, throat or neck infection"], ["gul", "Vomiting, scope, bone, battery or corrosive before"], ["op", "Heart surgery in recent weeks or months"], ["low", "CT: below the split of the windpipe"], ["all", "Serious penicillin or cephalosporin allergy"], ["kid", "Kidney disease"]],
        (v, g) => {
          const a = v("age"), w = v("wt"), L = [];
          if (bad(a, 0, 110) || bad(w, 0.5, 250) || mismatch(a, w)) return null;
          if (g("air")) L.push("<b>Airway first.</b> Keep upright. Anaesthesia, ENT and surgery now. No flat CT before the airway is safe.");
          if (g("shock")) L.push("<b>Shock:</b> fluid in small boluses with a fresh look after each, and a vasopressor early. Child without intensive care: boluses only if the pressure is low. Do not delay drainage.");
          if (g("neck")) L.push("Scan neck <b>and</b> chest. The tooth or throat source must be treated too.");
          if (g("gul")) L.push("Nothing by mouth. CT with swallowed contrast. Remove a battery at once.");
          if (g("op")) L.push("Call the heart surgery team. Add vancomycin after cultures.");
          if (g("low")) L.push("Below the split: neck drainage alone is often not enough. Chest drainage team needed.");
          if (!n(a) || !n(w)) { L.push("Enter age and weight for first doses. Any suspected case needs same-day referral, even with nothing ticked."); return L; }
          if (a < 2 / 12) { L.push("Under 2 months: doses differ. Call the newborn unit now. No dose is shown."); return L; }
          const adult = a >= 18 || (a >= 12 && w >= 50);
          if (g("all")) L.push("<b>Allergy:</b> no ceftriaxone or piperacillin–tazobactam from this tool. Metronidazole alone is not enough cover: phone now for a plan, such as adding vancomycin and gentamicin. Do not delay.");
          else {
            if (adult) L.push("Ceftriaxone <b>2 g</b> IV over 30 minutes, once a day");
            else { const lo = Math.min(50 * w, 2000), hi = Math.min(100 * w, w >= 50 ? 2000 : 4000); L.push("Ceftriaxone <b>" + (mg(lo) === mg(hi) ? mg(lo) : mg(lo) + " to " + mg(hi)) + " mg</b> IV over 30 minutes, once a day (50–100 mg/kg; upper part if septic; over 2,000 mg only in severe sepsis)"); }
          }
          const met = adult ? 500 : Math.min(7.5 * w, 500);
          L.push((g("all") ? "" : "<b>with</b> ") + "metronidazole <b>" + mg(met) + " mg</b> (" + (Math.round(met / 5 * 10) / 10) + " mL of 5 mg/mL) over 30 minutes, every 8 hours");
          if (!g("all")) {
            const pt = (adult || w >= 40) ? 4500 : Math.min((a <= 0.75 ? 90 : 112.5) * w, 4500);
            L.push("<b>or instead of both,</b> piperacillin–tazobactam <b>" + gm(pt) + " g</b> over 30 minutes, every 8 hours");
          }
          const va = a >= 18, vb = va ? [Math.min(25 * w, 3000), Math.min(30 * w, 3000)] : [Math.min(15 * w, 2000 / 3), Math.min(15 * w, 2000 / 3)];
          const t = Math.max(60, Math.ceil(vb[1] / 10));
          L.push((g("all") ? "If the plan includes it" : "If MRSA is likely or after heart surgery") + ", add vancomycin <b>" + (vb[0] === vb[1] ? mg(vb[0]) : mg(vb[0]) + " to " + mg(vb[1])) + " mg</b> first dose, in at least " + Math.ceil(vb[1] / 5) + " mL, over at least " + t + " minutes");
          if (!va) L.push("Give this vancomycin dose every 8 hours, not above 2 g a day.");
          else L.push("Then vancomycin " + mg(Math.min(15 * w, 1500)) + " mg every 12 hours, by kidney tests and levels." + (a >= 65 ? " Older adults often need less: ask first." : ""));
          if (g("kid")) L.push("Kidney disease: give the first dose in full, then ask about lower or less frequent doses.");
          L.push("Cultures first if no delay. Keep ceftriaxone away from Ringer's and calcium. Refer the same day for drainage.");
          return L;
        });
    }
  });
})();
