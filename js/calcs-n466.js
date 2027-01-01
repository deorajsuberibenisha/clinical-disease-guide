/* N-466 calculators: nerveregrowcalc, fblidocainecalc, subduralempyemacalc */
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
  /* weight that cannot belong to this age: most likely a typing error */
  const odd = (w, a) => (a >= 18 && w < 25) || (a >= 10 && w < 12) || (a >= 5 && w < 8) || (a >= 2 && w < 5) || (a < 1 && w > 16) || (a < 3 && w > 30) || (a < 6 && w > 50);
  /* round down so a limit is never passed */
  const dn = (x, d) => { const p = Math.pow(10, d); return String(Math.floor(x * p + 1e-9) / p); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
    nerveregrowcalc(el, U) {
      build(el, U, "Nerve injury: what to do and how long regrowth takes",
        [["d", "Distance from the injury to the first muscle to recover (mm)", "e.g. 150"], ["m", "Months since the injury", "e.g. 0"]],
        [["open", "Cut or penetrating wound"], ["rx", "Deficit is new since plaster, reduction, surgery or injection"], ["danger", "Cold limb, tense swelling, or joint still out of place"], ["none", "No sign of recovery so far"]],
        (v, g) => {
          const d = v("d"), m = v("m");
          if (bad(d, 1, 1200) || bad(m, 0, 240)) return null;
          const L = [];
          if (g("danger")) L.push("<b>Emergency now:</b> reduce the joint, release tight dressings, check pulse and compartments, call the surgeon.");
          if (g("rx")) L.push("<b>New since treatment:</b> open plaster and padding to the skin and reposition the limb. Not better: immediate specialist advice.");
          if (g("open")) L.push("<b>Open wound:</b> specialist advice within 24 hours. Repair within 24 hours if possible, otherwise within 14 days.");
          if (n(d)) {
            const days = Math.round(d + 30), mo = days / 30.4;
            L.push(`Regrowth at about 1 mm a day after about 30 days of delay: ${Math.round(d)} + 30 = ${days} days, about ${mo.toFixed(1)} months from the injury or the repair.`);
            if (mo > 12) L.push("This is longer than the 1 year that muscle can wait. Ask early about a nerve or tendon transfer.");
            else if (mo > 6) L.push("This is a long way for the time allowed. Early specialist review matters.");
          }
          if (n(m) && g("none")) {
            if (m > 6) L.push("More than 6 months without recovery: refer now for graft, nerve transfer or tendon transfer.");
            else if (m >= 3) L.push("3 months or more without recovery: nerve study and referral now.");
            else L.push("Under 3 months: keep to planned checks at 2, 6 and 12 weeks. A wound over the nerve still needs exploration.");
          }
          if (!L.length) L.push("Enter the distance, or tick what applies.");
          else L.push("An estimate only. A nerve that is fully divided will not regrow unless it is repaired.");
          return L;
        });
    },
    fblidocainecalc(el, U) {
      build(el, U, "Lidocaine (lignocaine) limit for wound or digital block",
        [["w", "Weight (kg)", "e.g. 20"], ["a", "Age (years)", "e.g. 6"]],
        [["adr", "Solution contains adrenaline"], ["frail", "Liver disease, heart failure or frail"]],
        (v, g) => {
          const w = v("w"), a = v("a");
          if (bad(w, 2, 250) || bad(a, 0, 120)) return null;
          if (!n(w) || !n(a)) return ["Enter weight and age."];
          if (odd(w, a)) return null;
          const child = a < 18, L = [];
          const work = Math.min(3 * w, 200);
          const line = (mg, t) => `${t}: <b>${dn(mg, 0)} mg</b> = ${dn(mg / 10, 1)} mL of 1% or ${dn(mg / 20, 1)} mL of 2%.`;
          L.push(line(work, `Working limit, 3 mg/kg, at most 200 mg${3 * w > 200 ? " (cap reached)" : ""}`));
          if (!child) {
            L.push(g("adr") ? line(Math.min(7 * w, 500), "Label ceiling with adrenaline, 7 mg/kg, at most 500 mg") : `Plain: the US label allows up to ${dn(Math.min(4.5 * w, 300), 0)} mg (4.5 mg/kg, at most 300 mg) but the UK label stops at 200 mg. Going over the working limit needs a senior decision.`);
          } else {
            L.push("Child: stay at the working limit, with or without adrenaline.");
            if (a < 12) L.push("Under 12 years: do not repeat within 4 hours.");
            if (a <= 3) L.push("The US label gives dose advice only for children over 3 years. Use the least, have a second person check, or refer.");
          }
          if (g("frail")) L.push("Use less than the working limit and wait longer between injections.");
          L.push("This is the total for all injections together. Draw back before each injection. 1% is 10 mg in 1 mL; 2% is 20 mg in 1 mL.");
          return L;
        });
    },
    subduralempyemacalc(el, U) {
      build(el, U, "Suspected subdural empyema: red flags and first doses",
        [["w", "Weight (kg)", "e.g. 24"], ["a", "Age (years; 0.5 for 6 months)", "e.g. 8"], ["gcs", "Coma score (3 to 15)", "e.g. 14"]],
        [["src", "Sinusitis, ear infection, skull surgery or meningitis"], ["foc", "Seizure, weakness, speech or eye movement trouble"], ["sick", "Fever with vomiting, neck stiffness or severe headache"], ["pup", "Unequal pupils, or slow pulse with high blood pressure"]],
        (v, g) => {
          const w = v("w"), a = v("a"), gcs = v("gcs");
          if (bad(w, 2, 250) || bad(a, 0, 120) || bad(gcs, 3, 15)) return null;
          if (n(w) && n(a) && odd(w, a)) return null;
          const L = [];
          if (g("pup") || (n(gcs) && gcs <= 8)) L.push("<b>Critical:</b> airway, treat raised pressure, antibiotics now, immediate transfer to neurosurgery.");
          else if (g("foc") || (n(gcs) && gcs < 15)) L.push("<b>Treat as an emergency:</b> antibiotics now, contrast MRI or CT today, phone the neurosurgeon.");
          else if (g("src") && g("sick")) L.push("<b>Possible:</b> antibiotics, contrast scan today, and a call to the neurosurgeon.");
          if (L.length) L.push("No lumbar puncture until a scan has excluded a mass.");
          if (n(w) && n(a)) {
            if (a < 0.25) L.push("Under 3 months: doses depend on age in days. Use the newborn and young infant page and a specialist.");
            else if (a >= 18) {
              L.push("Ceftriaxone <b>2 g</b> IV every 12 hours.");
              L.push("Metronidazole <b>500 mg</b> (100 mL of 5 mg/mL) IV every 8 hours.");
              L.push("Vancomycin if Staphylococcus is likely: see the antibiotic table.");
            } else {
              const c = Math.min(50 * w, 2000), m1 = Math.min(7.5 * w, 500), m2 = Math.min(10 * w, 500);
              const V = a < 12 ? 20 : 15, vd = Math.min(V * w, 1000);
              L.push(`Ceftriaxone 50 mg/kg: <b>${dn(c, 0)} mg</b> IV every 12 hours${50 * w > 2000 ? " (2 g cap)" : ""}.`);
              L.push(m1 === m2 ? `Metronidazole: <b>500 mg</b> (100 mL of 5 mg/mL) IV every 8 hours (cap).` : `Metronidazole 7.5 to 10 mg/kg: <b>${dn(m1, 0)} to ${dn(m2, 0)} mg</b> (${dn(m1 / 5, 1)} to ${dn(m2 / 5, 1)} mL of 5 mg/mL) IV every 8 hours${10 * w > 500 ? " (500 mg cap)" : ""}.`);
              L.push(`Vancomycin, if Staphylococcus is likely, ${V} mg/kg: <b>${dn(vd, 0)} mg</b> IV every 6 hours${V * w > 1000 ? " (1 g cap for first doses)" : ""}, then by blood level and kidney function.`);
            }
          } else L.push("Enter weight and age for doses.");
          return L;
        });
    }
  });
})();
