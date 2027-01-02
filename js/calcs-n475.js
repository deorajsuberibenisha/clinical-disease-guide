/* N-475 calculators: bone pain and Ewing emergency check, temozolomide dose and blood count check, stiff heart diuretic check. Sources are on each page. */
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
  const r1 = x => String(Math.round(x * 10) / 10);
  const r2 = x => (Math.round(x * 100) / 100).toFixed(2);
  const to5 = x => Math.round(x / 5) * 5;
  const mismatch = (a, w) => n(a) && n(w) && ((a >= 16 && w < 25) || (a >= 10 && w < 12) || (a >= 2 && w < 6) || (a < 1 && w > 16) || (a < 5 && w > 40) || (a < 10 && w > 90));
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
    ewingbonecheck(el, U) {
      build(el, U, "Bone pain or swelling: how fast, and what next?",
        [["age", "Age (years)", "e.g. 13"], ["temp", "Temperature now (°C)", "e.g. 37.2"]],
        [["pain", "Bone pain that is lasting, at night, or getting worse"], ["lump", "Lump or swelling on or near a bone"], ["cord", "Leg weakness, numbness, or new trouble passing urine or stool"], ["frac", "Break after a small injury, or sudden severe pain"], ["chemo", "Had cancer chemotherapy in recent weeks"], ["xbad", "X-ray: bone destroyed, new bone, lifted bone lining or soft tissue mass"], ["xok", "X-ray looks normal"], ["ill", "Looks very unwell, or cannot move the limb or joint"]],
        (v, g) => {
          const a = v("age"), t = v("temp"), L = [];
          if (bad(a, 0, 110) || bad(t, 30, 44)) return null;
          if (g("xbad") && g("xok")) return ["Tick only one X-ray result."];
          const any = ["pain", "lump", "cord", "frac", "chemo", "xbad", "xok", "ill"].some(g) || (n(t) && t >= 38);
          if (!any) return ["Enter the age and temperature, and tick what you find. No advice is given until something is ticked. An empty form does not mean safe."];
          if (g("cord")) L.push("<b>Emergency: possible pressure on the spinal cord.</b> Keep the spine still. MRI of the whole spine within 24 hours. Call the spine, cancer and paediatric or medical teams now. Do not remove bone from the spine before a bone cancer team has been asked, unless it is the only way to save the cord.");
          if (g("chemo") && n(t) && t >= 38) L.push("<b>Emergency: fever after chemotherapy.</b> Blood culture and full blood count, and an antibiotic into a vein within 1 hour. Do not wait for the count.");
          else if (g("chemo") && !n(t)) L.push((g("ill") ? "<b>Very unwell after chemotherapy: treat as sepsis now, even without fever.</b> " : "") + "<b>Measure the temperature now.</b> At 38.0 °C or more after chemotherapy, give an antibiotic into a vein within 1 hour.");
          else if (g("chemo")) L.push(g("ill") ? "<b>Very unwell after chemotherapy: treat as sepsis even without fever.</b>" : "No fever now. Recheck if shivering or unwell. Low white cells can hide infection.");
          if (g("frac")) L.push("<b>Splint and give pain relief. Do not put in a nail, plate or screws</b> until a tumour has been ruled out.");
          if (!g("chemo") && n(t) && t >= 38 && ["pain", "lump", "ill", "frac", "xbad", "xok"].some(g)) L.push("Fever with a bone problem: treat as bone infection today and take blood cultures. <b>Fever does not rule out Ewing sarcoma.</b> Get the X-ray and MRI as well.");
          if (g("ill") && !g("chemo")) L.push("Very unwell or will not move the joint: admit today. Look for joint and bone infection first.");
          if (g("xbad")) L.push("<b>Suspicious X-ray:</b> call the bone tumour centre now (this app uses within 48 hours for a child or young person). MRI of the whole bone. No biopsy, drainage or scraping locally.");
          else if (g("xok")) L.push("<b>A normal X-ray does not rule out a bone cancer.</b> If pain or a lump lasts, ask for an urgent MRI or refer.");
          else if (g("pain") || g("lump") || g("frac")) L.push("<b>X-ray now</b>, two views, with the whole bone. Child or young person: within 48 hours.");
          if (n(a) && a >= 40 && (g("xbad") || g("pain") || g("lump"))) L.push("Aged 40 or more: spread from another cancer and myeloma are more likely. Still ask before any biopsy.");
          if (!L.length) L.push("Fever alone is not enough to judge. Examine the patient, find the cause of the fever, and tick what you find.");
          if (!n(a)) L.push("Enter the age: it changes what is likely.");
          return L;
        });
    },
    gbmtmzcheck(el, U) {
      build(el, U, "Temozolomide check: surface area, trial dose and today's blood count",
        [["age", "Age (years)", "e.g. 58"], ["ht", "Height (cm)", "e.g. 165"], ["wt", "Weight (kg)", "e.g. 60"], ["anc", "Neutrophils (×10⁹/L)", "e.g. 2.4"], ["plt", "Platelets (×10⁹/L)", "e.g. 160"], ["crcl", "Creatinine clearance (mL/min)", "e.g. 80"], ["temp", "Temperature (°C)", "e.g. 36.8"]],
        [["rt", "Now having radiotherapy with daily temozolomide"], ["c1", "First 5-day cycle, 4 weeks after radiotherapy"], ["c2", "Second or later 5-day cycle"], ["bleed", "Bleeding or new bruises"], ["preg", "Pregnant, may be pregnant, or breastfeeding"]],
        (v, g) => {
          const a = v("age"), h = v("ht"), w = v("wt"), c = v("anc"), p = v("plt"), k = v("crcl"), t = v("temp"), L = [];
          if (bad(a, 0, 110) || bad(h, 120, 220) || bad(w, 30, 200) || bad(c, 0, 100) || bad(p, 0, 2000) || bad(k, 0, 250) || bad(t, 30, 44)) return null;
          if ([h, w, c, p, t, k].every(x => !n(x)) && !g("bleed") && !g("preg")) return ["Enter age, height, weight, neutrophils, platelets and creatinine clearance, and tick one phase. No advice is given until then. This tool checks a plan from the cancer centre. It is not for starting treatment."];
          if (n(t) && t >= 38) L.push("<b>Fever: treat as an emergency.</b> Antibiotic into a vein within 1 hour. Hold temozolomide.");
          if (g("bleed")) L.push("<b>Bleeding: hold temozolomide</b>, check platelets now and call the cancer centre.");
          if (g("preg")) L.push("<b>Do not give temozolomide.</b> It can harm the baby. Call the cancer centre.");
          if (!n(a)) { L.push("Enter the age before any dose is shown."); return L; }
          if (a < 18) { L.push("Under 18: no dose is given here. The label says it has not been shown to work in children. Ask the children's cancer centre."); return L; }
          const ph = ["rt", "c1", "c2"].filter(g);
          if (ph.length !== 1) { L.push(ph.length ? "Tick only one phase." : "Tick the phase of treatment."); return L; }
          if (!n(c) || !n(p)) { L.push("Enter <b>both</b> neutrophils and platelets. No dose without a blood count."); return L; }
          if (c > 20) L.push("Neutrophils above 20: check the unit. 2,400 per microlitre is 2.4.");
          const stop = g("rt") ? (c < 0.5 || p < 10) : false;
          const hold = g("rt") ? (c < 1.5 || p < 100) : (c < 1 || p < 50);
          if (stop) { L.push("<b>Stop temozolomide for the rest of the radiotherapy phase</b> (neutrophils below 0.5 or platelets below 10). Call the centre today."); return L; }
          if (hold) { L.push(g("rt") ? "<b>Hold today's dose.</b> Restart only when neutrophils are 1.5 or more and platelets 100 or more." : g("c1") ? "<b>Do not start.</b> The first cycle needs neutrophils of 1.5 or more and platelets of 100 or more. Repeat the count each week and call the centre today. If this count was taken after cycle 1, tick the second or later cycle instead." : "<b>Do not give this cycle.</b> Repeat the count each week. When neutrophils are 1.5 or more and platelets 100 or more, the next cycle is lowered by 50 mg/m². If 100 mg/m² is not tolerated, it is stopped."); return L; }
          if (!g("rt") && (c < 1.5 || p < 100)) { L.push("<b>Wait.</b> A new cycle needs neutrophils of 1.5 or more and platelets of 100 or more. Repeat the count in a week and call the centre."); return L; }
          L.push("Blood count is high enough by the drug label.");
          if (g("bleed") || g("preg") || (n(t) && t >= 38)) { L.push("No dose is shown because of the warning above."); return L; }
          if (!n(h) || !n(w) || !n(k)) { L.push("Enter height, weight and creatinine clearance to see the trial dose. On dialysis no dose has been worked out: ask the centre."); return L; }
          const b = Math.sqrt(h * w / 3600);
          L.push(`Body surface area about <b>${r2(b)} m²</b>.`);
          if (k / b < 36) { L.push(`<b>No dose is shown.</b> Clearance is ${r1(k / b)} mL/min per m² of body surface. The label has no dose below 36, or on dialysis. Ask the centre.`); return L; }
          if (g("rt")) L.push(`Trial dose 75 mg/m² = about <b>${to5(75 * b)} mg once a day</b>, every day of the radiotherapy course (42 to 49 days). One dose a day is the maximum.`);
          if (g("c1")) L.push(`Trial dose 150 mg/m² = about <b>${to5(150 * b)} mg once a day for 5 days</b>, then 23 days off. Total for the cycle about ${5 * to5(150 * b)} mg.`);
          if (g("c2")) L.push(`150 mg/m² = about ${to5(150 * b)} mg. 200 mg/m² = about ${to5(200 * b)} mg and is the <b>maximum</b>. Once a day for 5 days, then 23 days off. 200 only from cycle 2, and only if cycle 1 caused no important harm. If it was not raised at cycle 2, do not raise it later. If the centre has lowered the dose, use the lower dose: 100 mg/m² = about ${to5(100 * b)} mg.`);
          L.push("<b>Compare with the written plan. If they differ, call the cancer centre before giving any capsule.</b>");
          return L;
        });
    },
    rcmdiureticcheck(el, U) {
      build(el, U, "Stiff heart: careful water tablet and clot check",
        [["age", "Age (years)", "e.g. 46"], ["wt", "Weight (kg)", "e.g. 55"], ["sbp", "Upper blood pressure (mmHg)", "e.g. 104"], ["k", "Potassium (mmol/L)", "e.g. 4.2"], ["egfr", "Kidney function, eGFR (mL/min)", "e.g. 68"]],
        [["wet", "Swelling, ascites or wet lungs"], ["dry", "Dizzy on standing, poor urine or rising creatinine"], ["anu", "No urine, or on dialysis"], ["af", "Atrial fibrillation or flutter"], ["clot", "Clot seen in the heart"], ["bleed", "Active bleeding"], ["dig", "Taking digoxin"]],
        (v, g) => {
          const a = v("age"), w = v("wt"), s = v("sbp"), k = v("k"), e = v("egfr"), L = [];
          if (bad(a, 0, 110) || bad(w, 1.5, 250) || bad(s, 30, 280) || bad(k, 1, 10) || bad(e, 0, 200) || mismatch(a, w)) return null;
          const any = ["wet", "dry", "anu", "af", "clot", "bleed", "dig"].some(g);
          if (!any && !n(s) && !n(k)) return ["Enter age, weight, blood pressure, potassium and kidney function, and tick what you find. No advice is given until then."];
          if (g("clot") || g("af")) L.push(g("bleed") ? "<b>Needs clot prevention but is bleeding:</b> stop the bleeding first and ask a specialist today." : g("clot") ? "<b>Clot in the heart:</b> needs a full anticoagulant dose unless there is a strong reason not to. Ask a specialist today." : "<b>Atrial fibrillation or flutter with a stiff heart:</b> plan an anticoagulant whatever the stroke score. With amyloid this is a firm recommendation.");
          if (g("dig")) L.push("On digoxin: check kidney function and potassium now. Stiff hearts, above all with amyloid, may be harmed at usual blood levels.");
          if (n(k) && k >= 6) L.push("<b>Potassium 6.0 or more:</b> ECG and treat high potassium now. Stop spironolactone.");
          if (n(k) && k < 3.5) L.push("<b>Potassium is low.</b> Correct it. Furosemide will lower it more.");
          if (n(k) && k < 3) { L.push("<b>Below 3.0: no furosemide dose is shown.</b> ECG, replace potassium, and ask a specialist."); return L; }
          if (g("anu")) { L.push("<b>No furosemide or spironolactone dose.</b> Furosemide must not be used when there is no urine. Call the kidney team."); return L; }
          if (!n(a)) { L.push("Enter the age before any dose is shown."); return L; }
          if (a < 18 && !n(w)) { L.push("Under 18: enter the weight before any dose is shown."); return L; }
          if (!n(s) || !n(k) || !n(e)) { L.push("Enter blood pressure, potassium and eGFR before any dose is shown."); return L; }
          const low = a >= 12 ? 90 : a >= 1 ? 70 + 2 * a : 70;
          if (s < low) { L.push("<b>Blood pressure is low for age: no diuretic dose is shown.</b> Call a specialist. More diuretic can lower the heart output further."); return L; }
          if (g("dry")) { L.push("<b>May be too dry: hold or cut the diuretic</b> and check again within a day. A stiff heart needs a high filling pressure."); return L; }
          if (!g("wet")) { L.push("No fluid overload ticked: no new diuretic is suggested."); return L; }
          if (a < 18) {
            if (a < 0.1) { L.push("Newborn: children's heart specialist only. No dose is shown."); return L; }
            const lo = Math.min(0.5 * w, 20), hi = Math.min(w, 40);
            L.push(`Furosemide, first dose 0.5 to 1 mg/kg into a vein or by mouth = <b>${r1(lo)} to ${r1(hi)} mg</b>. Start at the lower end. Into a vein over 1 to 2 minutes, or slower.`);
            L.push("Do not repeat within 2 hours. Usual gap 8 hours.");
            L.push(`Maximum into a vein: 40 mg in one dose and 6 mg/kg a day = <b>${r1(Math.min(6 * w, 120))} mg a day</b>. Ask a heart specialist well before that.`);
            if (k > 5 || e <= 50) L.push("No spironolactone: potassium is above 5.0 or eGFR is 50 or less. Ask a specialist.");
            else L.push(`Spironolactone, if a specialist agrees: 1 mg/kg once a day = <b>${r1(Math.min(w, 25))} mg</b>. This tool stops at 25 mg to start. Daily maximum here 3 mg/kg, and not above 50 mg.`);
          } else {
            L.push("Furosemide into a vein: <b>20 mg</b> over 1 to 2 minutes, up to 40 mg for wet lungs. Or 20 to 40 mg by mouth once a day. Check urine and blood pressure at 2 hours before any more.");
            if (e < 30) L.push("eGFR below 30: a larger dose may be needed. Decide with a specialist.");
            if (k > 5 || e < 30) L.push("<b>No spironolactone:</b> potassium is above 5.0 or eGFR is below 30.");
            else if (e <= 50) L.push("Spironolactone: 25 mg <b>every other day</b> is the most to start with at this kidney function.");
            else L.push("Spironolactone: 25 mg once a day. Daily maximum for heart failure 50 mg.");
          }
          L.push("Check potassium and creatinine within 1 week, and weight every day.");
          return L;
        });
    }
  });
})();
