/* N-469 calculators: pyonephcalc (infected blocked kidney: urgency and first doses), oabcalc (bladder medicine safety check), tensionptxcalc (needle, drain and lidocaine by age and weight). Sources are on each page. */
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
  const r0 = x => Math.round(x).toLocaleString("en-US");
  const r1 = x => String(Math.round(x * 10) / 10);
  const r2 = x => String(Math.round(x * 100) / 100);
  /* does this weight fit this age at all? wide limits, only to catch typing errors */
  const mismatch = (a, w) => n(a) && n(w) && ((a >= 16 && w < 25) || (a >= 10 && w < 12) || (a >= 2 && w < 6) || (a < 1 && w > 16) || (a < 5 && w > 40) || (a < 10 && w > 90));

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    pyonephcalc(el, U) {
      build(el, U, "Infected blocked kidney: how fast, and first doses",
        [["age", "Age (years)", "e.g. 46"], ["wt", "Weight (kg)", "e.g. 55"]],
        [["block", "Scan shows a blocked (wide) kidney"], ["inf", "Fever, rigors, raised white cells or other infection signs"],
         ["shock", "Low pressure, confusion, high lactate or other sepsis sign"], ["one", "One kidney, both sides blocked, or no urine"],
         ["preg", "Pregnant"], ["gas", "Gas in the kidney, or low platelets"],
         ["neo", "Baby up to 28 days old"], ["ckd", "Kidney function poor or not known"], ["resist", "Resistant germ before, recent hospital stay, or getting worse on antibiotics"]],
        (v, g) => {
          const a = v("age"), w = v("wt"), L = [];
          if (bad(a, 0, 110) || bad(w, 0.5, 250) || mismatch(a, w)) return null;
          if (n(a) && g("neo") && a >= 1) return null;
          if (n(a) && g("preg") && (a < 10 || a > 60)) return null;
          const baby = g("neo") || (n(a) && a < 0.08);
          const any = ["block", "inf", "shock", "one", "preg", "gas"].some(g);
          const infected = g("inf") || g("shock");
          if (!any) L.push("Tick what you found on the scan and at the bedside. Nothing ticked does not mean low risk.");
          else if (g("block") && infected) {
            if (g("shock") || g("one") || g("preg") || g("gas")) L.push("<b>Most urgent.</b> Resuscitate and drain within hours. Call the operator or the referral hospital now.");
            else L.push("<b>Urgent.</b> Infected blocked kidney: drain the same day, and not later than 24 hours. Call now.");
          } else if (infected) L.push("<b>Infection, no blockage ticked.</b> Scan both kidneys and the bladder now. In sepsis give the antibiotic within 1 hour, before the scan if needed.");
          else if (g("block")) L.push("<b>Blocked kidney, no infection ticked.</b> Check temperature, white cells and urine. Look again every few hours. " + (g("one") ? "One kidney, both sides or no urine still needs urgent drainage advice today." : "Any fever makes it urgent."));
          else L.push("Scan for blockage and look for infection. Tick those boxes to get the urgency.");
          if (!n(a) || !n(w)) { L.push("Enter age and weight for doses."); return L; }
          const adult = a >= 18;
          if (baby) L.push("Newborn: do not use this tool for doses. Ceftriaxone can be unsafe. Call the newborn team; see the cefotaxime line in the table.");
          else {
            const cef = adult ? 2000 : Math.min(75 * w, 2000);
            if (!adult && g("shock")) { const lo = Math.min(80 * w, 4000), hi = Math.min(100 * w, 4000); L.push(`Ceftriaxone in septic shock: ${lo === hi ? r0(hi) : r0(lo) + "–" + r0(hi)} mg IV a day, in one dose or two, over 30–60 minutes at up to 40 mg/mL. 80–100 mg/kg, ceiling 4 g a day. Not in the same line as Ringer's lactate.`); }
            else L.push(`Ceftriaxone: ${r0(cef)} mg IV once a day, over 30 minutes at up to 40 mg/mL (at least ${r1(cef / 40)} mL). ${adult ? "Ceiling 4 g a day." : "75 mg/kg, ceiling 2 g a day."} Not in the same line as Ringer's lactate.`);
            if (g("ckd")) L.push(adult ? "Ceftriaxone later doses: if clearance is under 10 mL/min, no more than 2 g a day." : `Ceftriaxone later doses: in severe kidney failure no more than ${r0(Math.min(50 * w, 2000))} mg a day (50 mg/kg, ceiling 2 g).`);
            if (g("resist") || g("shock")) {
              if (adult) L.push("Ask for meropenem 1 g IV 8-hourly over 15–30 minutes (lower dose later if kidney function is poor). Give ceftriaxone now if meropenem is not at hand.");
              else if (a >= 0.25) L.push(`Ask for meropenem ${r0(Math.min(20 * w, 1000))} mg IV 8-hourly over 15–30 minutes (20 mg/kg, ceiling 1 g a dose, 3 g a day; less if kidney function is poor). Give ceftriaxone now if it is not at hand.`);
              else L.push("Under 3 months: ask the specialist for the meropenem dose.");
            }
            if (g("ckd")) L.push("Gentamicin: do not add it while kidney function is poor or unknown.");
            else if (g("preg")) L.push("Gentamicin: avoid in pregnancy if another drug will work.");
            else if (w > 100) L.push("Gentamicin: over 100 kg do not use the full weight. Work out 5 mg/kg from lean weight with a pharmacist or senior doctor.");
            else L.push(`If kidney function is known to be good and gentamicin is needed: ${a >= 12 ? "5" : "5–7.5"} mg/kg once a day = ${a >= 12 ? r0(5 * w) : r0(5 * w) + "–" + r0(7.5 * w)} mg (most in a day)${adult ? " in 50–200 mL saline over 30 minutes to 2 hours" : " as an infusion over at least 30 minutes"}. Use lean weight in obesity. Check creatinine and levels.`);
            if (g("shock")) L.push(adult ? `Fluid: 300–500 mL at a time, checking after each, up to ${r0(30 * w)} mL (30 mL/kg) in 3 hours. Less if no urine or heart failure.` : `Fluid: ${r0(Math.min(10 * w, 500))}–${r0(Math.min(20 * w, 1000))} mL (10–20 mL/kg, kept to 1,000 mL a time) if pressure is low, then check again. Follow the child sepsis page.`);
          }
          L.push("This tool does not replace the specialist. The decision to drain is clinical.");
          return L;
        });
    },

    oabcalc(el, U) {
      build(el, U, "Overactive bladder: is a tablet safe today?",
        [["age", "Age (years)", "e.g. 72"], ["pvr", "Urine left after passing urine (mL)", "e.g. 40"], ["sbp", "Systolic pressure (mmHg)", "e.g. 138"], ["dbp", "Diastolic pressure (mmHg)", "e.g. 84"], ["egfr", "eGFR or creatinine clearance (mL/min)", "e.g. 60"]],
        [["red", "Blood in urine, pain, fever, leg weakness, numb saddle area, or cannot pass urine"], ["uti", "Urine infection or sugar in urine not yet treated"],
         ["gl", "Glaucoma, myasthenia gravis, blocked bladder outlet, severe bowel inflammation, or stomach or bowel that does not empty"], ["mem", "Memory problem, past confusion, or taking a dementia drug"],
         ["frail", "Frail older person"], ["ach", "Already takes another drug with anticholinergic effect"], ["liver", "Liver disease"], ["preg", "Pregnant or breastfeeding"]],
        (v, g) => {
          const a = v("age"), p = v("pvr"), s = v("sbp"), d = v("dbp"), e = v("egfr"), L = [];
          if (bad(a, 0, 110) || bad(p, 0, 3000) || bad(s, 50, 280) || bad(d, 20, 180) || bad(e, 0, 200)) return null;
          if (n(s) && n(d) && d >= s) return null;
          if (g("red")) L.push("<b>Red flag.</b> Do not start a bladder tablet. Cannot pass urine, fever with loin pain, leg weakness or saddle numbness: same-day care. Blood or pain: early referral.");
          if (g("uti")) L.push("Treat infection or diabetes first, then judge the bladder again.");
          if (n(a) && a < 18) { L.push("This check is for adults. For a child use bowel care and toilet training first, and the dose table by age."); return L; }
          const miss = [];
          if (!n(a)) miss.push("age"); if (!n(p)) miss.push("urine left after passing"); if (!n(s) || !n(d)) miss.push("both blood pressure numbers"); if (!n(e)) miss.push("kidney function");
          if (miss.length) L.push("Still needed: " + miss.join(", ") + ". No medicine is called safe until these are entered.");
          if (n(p)) {
            if (p > 200) L.push(`<b>${r0(p)} mL left: no new bladder-relaxing tablet.</b> Look for blockage, check creatinine, ask urology.`);
            else if (p > 150) L.push(`<b>${r0(p)} mL left: too much for a start without urology advice.</b> Look for blockage, constipation and drugs.`);
            else if (p >= 100) L.push(`${r0(p)} mL left: borderline. Look for a cause. If a drug is used, scan again soon.`);
          }
          const highBp = (n(s) && s >= 180) || (n(d) && d >= 110);
          if (highBp) L.push("<b>Blood pressure is in the range where mirabegron must not be given.</b> Repeat and treat the pressure first.");
          if (g("preg")) { L.push("Use training, not tablets, in pregnancy. The Bhutan formulary says avoid oxybutynin in breastfeeding."); return L; }
          const stop = g("red") || g("uti") || (n(p) && p > 150);
          if (stop || miss.length) { L.push("Bladder training and bowel care can start when red flags are excluded."); return L; }
          if (g("gl")) L.push("Oxybutynin and similar drugs: do not give.");
          else if (g("mem")) L.push("Oxybutynin and similar drugs: avoid; confusion can get worse.");
          else {
            if (g("ach")) L.push("Review the other anticholinergic drug first. Two together raise the risk of confusion, constipation and retention.");
            if (g("liver") || e < 30) L.push("Kidney or liver disease: the label advises caution with oxybutynin. Ask a specialist; if used, start at the lowest dose, 2.5 mg two times a day.");
            else if (g("frail") || a >= 75) L.push("Oxybutynin fast-release, only if training is not enough: start 2.5 mg two times a day; no more than 5 mg two times a day. Watch for confusion.");
            else L.push("Oxybutynin fast-release, if training is not enough: 5 mg two or three times a day; ceiling 20 mg a day.");
          }
          if (!highBp) {
            if (e < 15) L.push("Mirabegron: not recommended at this kidney function.");
            else if (g("liver")) L.push("Mirabegron (not found in Bhutan's 2025 list): do not use in severe liver disease. In moderate liver disease" + (e < 30 ? " or at this kidney function" : "") + ", no more than 25 mg once a day.");
            else if (e < 30) L.push("Mirabegron (not found in Bhutan's 2025 list): no more than 25 mg once a day.");
            else L.push("Mirabegron (not found in Bhutan's 2025 list): 25 mg once a day; 50 mg after 4–8 weeks if needed. Check blood pressure again.");
          }
          L.push("Use one drug. Review at 4–8 weeks and stop it if it does not help.");
          return L;
        });
    },

    tensionptxcalc(el, U) {
      build(el, U, "Chest decompression: needle, drain and lidocaine",
        [["age", "Age (years; 0.5 = 6 months)", "e.g. 30"], ["wt", "Weight (kg)", "e.g. 65"]],
        [["neo", "Newborn baby"], ["fail", "Failing: very low oxygen, low pressure or drowsy"], ["arr", "No pulse after injury"], ["vent", "On a ventilator or bag"], ["left", "Left side"], ["obese", "Severe obesity"], ["blood", "Injury with blood in the chest"]],
        (v, g) => {
          const a = v("age"), w = v("wt"), L = [];
          if (bad(a, 0, 110) || bad(w, 0.4, 300) || mismatch(a, w)) return null;
          if (g("neo") && ((n(a) && a >= 0.25) || (n(w) && w > 8))) return null;
          if (g("arr")) L.push("<b>No pulse after injury: open both sides of the chest now.</b> Finger opening if trained; long wide needles on both sides if not. Do not use this tool first.");
          else if (g("fail")) L.push("<b>Failing with one-sided signs: let the air out now.</b> No X-ray first.");
          if (!n(a) && !n(w) && !g("neo")) { L.push("Enter age and weight for needle size, drain size and lidocaine limit. Nothing entered does not mean the patient is safe."); return L; }
          if (g("neo")) {
            L.push("Needle: 20–22 gauge cannula or 23 gauge butterfly, three-way tap, 10 mL syringe. Second space, mid-clavicular line, above the third rib, straight in. Stop when air comes.");
            L.push("Drain: 8–12 French.");
          } else if (n(a)) {
            if (a < 1) L.push("Needle: 22 gauge, about 2.5 cm, with a syringe. Stop when air comes. Drain: 8–12 French for air.");
            else if (a < 8) L.push(`Needle: ${a < 3 ? "22 gauge, 2.5 cm; or 20 gauge, 3.2 cm, if the child is bigger or the short one does not reach" : "20 gauge, about 3.2 cm"}, with a syringe. Stop when air comes. Drain for air: 8–12 or 14 French, by size.`);
            else if (a < 13) L.push("Needle: 18 gauge, about 4.5 cm, with a syringe. Drain for air: 14–20 French.");
            else if (a < 16) L.push("Needle: 16 gauge, about 5 cm; longer in an adult-sized teenager. Drain for air: 14–20 French.");
            else L.push("Needle: 14 gauge or wider, 7–8 cm (5 cm only in a small adult). Drain for air: under 14 French if stable; larger, about 28 French, for a big leak on a ventilator or unstable injury.");
            if (a >= 1 && a < 16) L.push("Ages between the published points (0, 5, 10 and 15 years) are joined by this tool. Choose by the child's size too.");
            L.push("Front site: second space, " + (a < 16 ? "a little outside the mid-clavicular line, in line with the nipple. " : "mid-clavicular line or a little outside. ") + (a < 16 ? "Side site: fourth space at the front or middle of the armpit line." : "Side site: " + (g("obese") ? "third or fourth" : "fourth or fifth") + " space, just in front of the mid-axillary line."));
            if (g("left")) L.push("Left side: prefer the front. A long needle at the side can reach the heart.");
            if (g("obese") && a >= 16) L.push("Severe obesity: front site with a needle of about 8 cm, or finger opening. The diaphragm sits higher, so go higher at the side.");
            if (g("blood")) {
              if (a >= 16) L.push("Blood in the chest: larger drain (about 28 French) if bleeding is heavy; call the surgeon and give blood.");
              else L.push("Blood in the chest, Melbourne guide: " + (a < 2 ? "16" : a < 5 ? "20" : a < 9 ? "24" : a < 13 ? "28" : "32") + " French. Call the surgeon.");
            }
          } else L.push("Enter age for needle and drain size.");
          if (g("vent")) L.push("On a ventilator: tension builds fast. Finger opening is suitable if trained. Drain as soon as possible.");
          if (n(w)) { const mg = Math.min(3 * w, 200); L.push(`Plain lidocaine limit: ${r1(mg)} mg (3 mg/kg, never above 200 mg) = ${r2(mg / 10)} mL of 1% or ${r2(mg / 20)} mL of 2%. No more for at least 4 hours. Do not wait for it in a dying patient.`); }
          else L.push("Enter weight for the lidocaine limit.");
          L.push("A needle is only a bridge. Place a drain and never clamp it while it bubbles.");
          return L;
        });
    }
  });
})();
