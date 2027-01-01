/* N-467 calculators: daicare (diffuse axonal injury: perfusion pressure, 3% saline and mannitol volumes, sympathetic storm score), pamdose (Naegleria first doses by weight), hmpvcare (hMPV: place of care, oxygen, fluids). 1 Jan 2027. */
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
  const int = x => !n(x) || Number.isInteger(x);
  /* weight that cannot belong to this age */
  const odd = (w, a) => (a >= 18 && w < 25) || (a >= 10 && w < 12) || (a >= 5 && w < 8) || (a >= 2 && w < 5) || (a < 1 && w > 16) || (a < 3 && w > 30) || (a < 6 && w > 50);
  const dn = (x, d) => { const p = Math.pow(10, d); return String(Math.floor(x * p + 1e-9) / p); };
  const band = (x, a, b, c) => x < a ? 0 : x < b ? 1 : x < c ? 2 : 3;

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
    daicare(el, U) {
      build(el, U, "Severe head injury: brain perfusion, 3% saline and mannitol, storm score", [
        ["a", "Age (years)", "e.g. 30"], ["w", "Weight (kg)", "e.g. 60"], ["sbp", "Systolic pressure (mmHg)", "e.g. 120"], ["na", "Sodium (mmol/L)", "e.g. 142"],
        ["map", "Mean pressure (mmHg)", "e.g. 85"], ["icp", "Pressure in the head (mmHg)", "if measured"],
        ["hr", "Storm: heart rate", "in the attack"], ["rr", "Storm: breaths a minute", "in the attack"], ["t", "Storm: temperature (°C)", "in the attack"],
        ["sw", "Storm: sweating 0–3", "0 none, 3 severe"], ["po", "Storm: posturing 0–3", "0 none, 3 severe"], ["dl", "Storm: points true, of 11", "0 to 11"]
      ], [["shift", "Large pupil, posturing or GCS falling now"], ["wet", "No urine, or lung oedema"]], (v, g) => {
        const a = v("a"), w = v("w"), sbp = v("sbp"), na = v("na"), map = v("map"), icp = v("icp"), hr = v("hr"), rr = v("rr"), t = v("t"), sw = v("sw"), po = v("po"), dl = v("dl");
        if (bad(a, 0, 110) || bad(w, 2, 250) || bad(sbp, 30, 280) || bad(na, 100, 190) || bad(map, 15, 220) || bad(icp, 0, 120) || bad(hr, 20, 260) || bad(rr, 3, 100) || bad(t, 25, 44) || bad(sw, 0, 3) || bad(po, 0, 3) || bad(dl, 0, 11) || !int(sw) || !int(po) || !int(dl)) return null;
        if (n(a) && n(w) && odd(w, a)) return null;
        if (n(map) && n(sbp) && map >= sbp) return null;
        const L = [], child = n(a) && a < 18;
        if (g("shift")) L.push("<b>Signs of brain shift: act now.</b> Airway, head up 30°, oxygen, osmotic dose below, call the neurosurgeon, repeat CT.");
        if (!n(a)) { L.push("Enter <b>age</b> first. Then weight, systolic pressure and sodium for the osmotic dose; mean pressure and head pressure for perfusion; the storm boxes for the storm score."); return L; }
        if (n(sbp)) {
          if (sbp < 90) L.push(child ? "Systolic below 90: in an older child this is low; in a baby compare with the normal for age. Look for bleeding and give fluid or blood. No mannitol while pressure is low." : "<b>Systolic below 90: treat this first.</b> Bleeding, fluid, blood. No mannitol.");
          else if (a >= 15 && sbp <= 110) L.push("Systolic is not above 110 mmHg. Raise it.");
        }
        if (n(map) && n(icp)) {
          const c = map - icp, lo = child ? 40 : 60, hi = child ? 50 : 70, lim = child ? 20 : 22, high = child ? icp >= 20 : icp > 22;
          if (c <= 0) L.push("<b>Perfusion pressure is zero or less.</b> Check both readings and the zero level now; if true, this is an extreme emergency.");
          else L.push(`Perfusion pressure = ${dn(map, 0)} − ${dn(icp, 0)} = <b>${dn(c, 0)} mmHg</b>. Aim ${lo}–${hi}${c < lo ? ": <b>too low</b>" : c > hi ? (child && a >= 6 && c <= 60 ? ": above 40–50, which can be right at this age (one children's hospital aims for 50–60 over 6 years). Do not lower the blood pressure to reach 50" : ": above range; do not push it higher with fluid or pressors") : ": in range"}.`);
          L.push(high ? `<b>Head pressure is high</b> (treat ${child ? "at 20 or more" : "above " + lim}). Basics first, then an osmotic dose.` : "Head pressure is under the treatment line. Keep watching; it can rise later.");
        } else if (n(map) || n(icp)) L.push("Enter both mean pressure and head pressure to work out perfusion.");
        if (n(w)) {
          if (!n(na) || !n(sbp)) L.push("Enter <b>sodium</b> and <b>systolic pressure</b> before an osmotic dose." + (g("shift") ? " If shift is happening and sodium is not back yet, do not wait for it: a senior decides on the first dose." : ""));
          else if (na > 155) L.push(`<b>Sodium ${dn(na, 0)}: above 155. No more 3% saline or mannitol</b> without a senior. Measure osmolality (limit 320).`);
          else {
            const lo = Math.min(250, w * (child ? 2 : 3)), hi = Math.min(250, w * 5);
            L.push(`3% saline: <b>${dn(lo, 0)}${hi > lo ? "–" + dn(hi, 0) : ""} mL</b> over 10–20 minutes (${child ? "2" : "3"}–5 mL/kg, max 250 mL a dose). Only for high pressure or shift, not as routine.`);
            if (g("wet")) L.push("<b>No mannitol</b>: no urine or lung oedema.");
            else if (sbp < 90) L.push("<b>No mannitol</b>: systolic is below 90.");
            else L.push(`Or mannitol 20%: 0.5 g/kg = <b>${dn(w * 0.5, 1)} g = ${dn(w * 2.5, 0)} mL</b> over 15–20 minutes, through a filter. Most in one dose: 1 g/kg = ${dn(w * 5, 0)} mL.`);
            L.push("Recheck sodium and osmolality after each dose. Stop at sodium 155 or osmolality 320.");
          }
        } else L.push("Enter <b>weight</b> for 3% saline and mannitol volumes.");
        const S = [hr, rr, t, sw, po, dl], any = S.some(n), all = S.every(n) && n(sbp);
        if (any && child) L.push("The storm score uses adult numbers. It is not worked out under 18 years.");
        else if (any && !all) L.push("Storm score: fill in all the storm boxes and the systolic pressure during the attack.");
        else if (any) {
          const s = band(hr, 100, 120, 140) + band(rr, 18, 24, 30) + band(sbp, 140, 160, 180) + band(t, 37, 38, 39) + sw + po, tot = s + dl;
          L.push(`Storm score: signs ${s} + points ${dn(dl, 0)} = <b>${dn(tot, 0)}</b>: ${tot >= 17 ? "<b>probable</b> sympathetic storm" : tot >= 8 ? "<b>possible</b> sympathetic storm" : "<b>unlikely</b> at present; score again if attacks go on"}. Rule out infection, fits, pain and low oxygen at any score.`);
        }
        return L;
      });
    },

    pamdose(el, U) {
      build(el, U, "Naegleria brain infection: first doses by weight (CDC 2026)", [["a", "Age (years)", "e.g. 14"], ["w", "Weight (kg)", "e.g. 42"]],
        [["sus", "Water up the nose in the last 2 weeks, or amoebae seen, or worse on ceftriaxone"], ["preg", "Pregnant or may be"], ["qt", "Long QT, low potassium or low magnesium"], ["kid", "Raised creatinine"], ["coma", "GCS 8 or less, or a large pupil"]], (v, g) => {
        const a = v("a"), w = v("w");
        if (bad(a, 0, 110) || bad(w, 2, 200)) return null;
        if (n(a) && n(w) && odd(w, a)) return null;
        const L = [];
        if (g("coma")) L.push("<b>Airway and pressure first:</b> head up, oxygen, 3% saline or mannitol, neurosurgeon.");
        if (!n(a) || !n(w)) { L.push("Enter <b>age and weight</b> to see doses. Meningitis antibiotics and dexamethasone must not wait for this tool."); return L; }
        L.push("<b>Ceftriaxone as for bacterial meningitis goes in first</b>, whatever this tool shows.");
        if (!g("sus")) L.push("Not ticked as suspected. Ask again about swimming, hot springs, wells and nose rinsing, and do a fresh wet mount. The doses below are for a suspected or proved case.");
        if (a < 1) L.push("<b>Baby: very few cases are on record.</b> Agree every dose with a specialist. The sums below are only the mg/kg rule.");
        const day = 1.5 * w, half = day / 2;
        L.push(`<b>Conventional</b> amphotericin B, days 1–3: 1.5 mg/kg a day = ${dn(day, 1)} mg a day, as <b>${dn(half, 1)} mg every 12 hours</b>. That is ${dn(half / 5, 1)} mL of 5 mg/mL, in ${dn(half * 10, 0)} mL of 5% dextrose (0.1 mg/mL), over 2–6 hours. Then 1 mg/kg once a day = ${dn(w, 1)} mg for 11 days.${w > 100 ? " <b>Very heavy patient: agree the dose with pharmacy.</b>" : ""}`);
        L.push("<b>Never above 1.5 mg/kg in a day. These numbers are not for liposomal amphotericin</b>, which has its own dose: specialist.");
        L.push(`Azithromycin <b>${dn(Math.min(500, 10 * w), 0)} mg</b> once a day (max 500). IV over 1–3 hours, never as a push. Rifampicin <b>${dn(Math.min(600, 10 * w), 0)} mg</b> once a day (max 600; single tablets are listed for referral hospitals only).`);
        L.push(a >= 18 ? "Posaconazole 300 mg twice on day 1, then 300 mg once a day. If not available, fluconazole today after a call to the specialist." : `Posaconazole 6–10 mg/kg = ${dn(Math.min(300, 6 * w), 0)}${w < 50 ? "–" + dn(Math.min(300, 10 * w), 0) : ""} mg, twice on day 1, then once a day (held at 300 mg a dose). Slow-release tablets cannot be split. If not available, fluconazole today after a call to the specialist.`);
        const dx = Math.min(10, 0.15 * w);
        L.push(`Dexamethasone <b>${dn(dx, 1)} mg</b> IV every 6 hours for 4 days (0.15 mg/kg${0.15 * w > 10 ? ", held at 10 mg as on our meningitis pages" : ""}).${a < 0.25 ? " Under 3 months: specialist decides." : ""}`);
        const md = w >= 45 ? 150 : 100, pk = md / w;
        if (g("preg")) L.push("<b>Miltefosine: harms the unborn baby.</b> Senior team and the woman decide together.");
        else if (w >= 40) L.push(`Miltefosine 50 mg <b>${w >= 45 ? "three times" : "twice"} a day</b> with food = ${pk.toFixed(1)} mg/kg a day${pk > 2.5 ? ". <b>This is above the 2.5 mg/kg limit</b> that CDC prints beside the same band: confirm with the specialist" : ""}.`);
        else if (a >= 12 && w >= 25) L.push(`Miltefosine: CDC${w >= 30 ? ", the US label" : ""} and WHO (the last for leishmaniasis) give <b>50 mg twice a day</b> at this age and weight = ${pk.toFixed(1)} mg/kg a day. That is <b>above the 2.5 mg/kg limit</b> CDC also prints: confirm with the specialist.`);
        else L.push(`Miltefosine: CDC's band says 50 mg twice a day, but that is ${pk.toFixed(1)} mg/kg a day, <b>above its own limit of 2.5</b> (here ${dn(2.5 * w, 0)} mg for the whole day).${w < 20 ? " Even one 50 mg capsule a day is above the limit." : ""} Do not give without a specialist's dose.`);
        if (g("qt")) L.push("<b>QT risk:</b> correct potassium and magnesium now; ECG before azithromycin and the azole, then daily.");
        if (g("kid")) L.push("Raised creatinine is not a reason to hold amphotericin in this illness. Good fluids, no gentamicin or ibuprofen, plan for dialysis. Fluconazole needs a lower repeat dose.");
        L.push("Daily potassium, magnesium and creatinine. Call the infectious disease team; CDC advice line +1 770 488 7100.");
        return L;
      });
    },

    hmpvcare(el, U) {
      build(el, U, "hMPV or other viral chest infection: where to care, oxygen, fluids", [["a", "Age (years; 6 months = 0.5)", "e.g. 0.5"], ["w", "Weight (kg)", "e.g. 7"], ["s", "SpO₂ in air (%)", "e.g. 93"], ["r", "Breaths in one minute", "e.g. 48"], ["f", "Feeding, % of normal", "e.g. 70"]],
        [["dan", "Danger sign: cannot drink, vomits all, fit, very sleepy or confused, grunting, blue, pauses in breathing"], ["hard", "Chest pulling in or hard breathing"], ["risk", "Born early, heart, lung, nerve or immune disease"], ["copd", "COPD or known high CO₂"], ["bac", "Looks septic, one-sided signs, pus, or fever that came back"], ["low", "Systolic below 90 (adult), or cold skin and slow refill"]], (v, g) => {
        const a = v("a"), w = v("w"), s = v("s"), r = v("r"), f = v("f");
        if (bad(a, 0, 110) || bad(w, 1, 250) || bad(s, 40, 100) || bad(r, 5, 120) || bad(f, 0, 100)) return null;
        if (n(a) && n(w) && odd(w, a)) return null;
        const L = [], child = n(a) && a < 18, ad = n(a) && a >= 18, severe = [], mod = [];
        if (g("dan")) severe.push("danger sign"); if (g("low")) severe.push("poor circulation");
        if (n(a)) {
          if (n(s) && (child ? s < 90 : s < (g("copd") ? 88 : 92))) severe.push("low oxygen");
          const fast = a < 2 / 12 ? 60 : a < 1 ? 50 : a < 5 ? 40 : 30;
          if (n(r)) { if (child ? (a < 1 && r > 70) : r >= 30) severe.push("very fast breathing"); else if (child && r >= fast) mod.push("fast breathing"); if (r < 10) severe.push("breathing too slow"); }
          if (child && n(f)) { if (f < 50) severe.push("feeds under half"); else if (f < 75) mod.push("feeds under three quarters"); }
          if (a < 0.25) mod.push("under 3 months");
          if (child && n(s) && s >= 90 && s < 92) mod.push("oxygen borderline");
          if (ad && !g("copd") && n(s) && s >= 92 && s < 94) mod.push("oxygen borderline");
        }
        if (g("hard")) mod.push("hard breathing"); if (g("risk")) mod.push("other illness or born early"); if (g("copd")) mod.push("COPD"); if (g("bac")) mod.push("signs of bacteria");
        if (severe.length) L.push(`<b>Severe: admit now</b> (${severe.join(", ")}). Oxygen if low, call for help, refer if you cannot watch closely.`);
        if (!n(a) || !n(s) || !n(r)) { L.push(`Enter <b>age, SpO₂ and breaths in one minute</b>${!n(a) || a < 18 ? ", and weight and feeding for a child" : ""}. No level of care is given until then.`); if (!n(a)) return L; }
        else if (!severe.length) {
          if (child && !n(f)) L.push("Enter <b>feeding</b> before deciding on home care.");
          else if (mod.length) L.push(`<b>Watch for some hours or admit</b> (${mod.join(", ")}).${a < 2 / 12 ? " Under 2 months with fever or fast breathing: always admit." : ""}`);
          else L.push("No admission sign in what you entered. Home is reasonable if the family knows the warning signs and can come back. See again in 2 days if under 1 year." + (a >= 65 ? " <b>At 65 or over</b> have a low threshold to admit, above all with confusion, a fast pulse or living alone; see again in 1–2 days." : ""));
        }
        if (n(s)) {
          if (child) L.push(s < 90 ? "Oxygen: nasal prongs 0.5–1 L a minute, up to 2 L. Aim above 90%." : "Oxygen not needed for the number alone. Recheck after a feed and in sleep.");
          else if (g("copd")) L.push(s < 88 ? "Oxygen: aim <b>88–92%</b>. Prongs 1–2 L a minute or 24% Venturi mask at 2–3 L. Blood gas." : "COPD: aim 88–92%. No extra oxygen at this reading; if on oxygen and above 92%, turn it down.");
          else L.push(s < 85 ? "Oxygen: <b>reservoir mask 15 L a minute</b>, then turn down. Aim 94–98%." : s < 94 ? "Oxygen: prongs 2–6 L a minute or simple mask 5–10 L. Aim 94–98%." : "Oxygen not needed at this reading.");
        }
        if (child) {
          if (!n(w)) L.push("Enter <b>weight</b> for fluids and paracetamol.");
          else if (w <= 40) {
            const d = w <= 10 ? 100 * w : w <= 20 ? 1000 + 50 * (w - 10) : 1500 + 25 * (w - 20);
            L.push(`Fluid for the whole day, feeds and drips together: <b>${dn(d, 0)} mL</b> (${dn(d / 24, 0)} mL an hour; ${dn(d / 12, 0)} mL every 2 hours by tube). Do not overfill.${a < 1 / 12 ? " <b>First month of life: use the newborn fluid plan instead.</b>" : ""}`);
          } else L.push("Over 40 kg: plan fluids as for an adult, by what the patient drinks and passes.");
          if (n(w) && a >= 2 / 12) L.push(`Paracetamol if fever and discomfort: <b>${dn(Math.min(1000, 15 * w), 0)} mg</b> every 6 hours, 4 doses a day at most.${w <= 40 ? ` As syrup of 250 mg in 5 mL: ${dn(15 * w / 50, 1)} mL. Read the strength on the bottle.` : ""}`);
          else if (n(w)) L.push("Under 2 months: no fever medicine at home. Any fever needs a doctor today.");
        } else L.push("Fluids: by mouth if able. IV only if dry or in shock; listen to the lung bases daily.");
        L.push(g("bac") ? "<b>Signs of bacteria:</b> start pneumonia or sepsis antibiotics for the age, and review at 48 hours." : !n(s) || !n(r) || severe.length ? "Antibiotics: decide after the full check; a severe illness needs a search for bacteria or sepsis even if the virus test is positive." : "No antibiotic for the virus alone. Look again at 48 hours, or sooner if worse.");
        return L;
      });
    }
  });
})();
