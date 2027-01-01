/* N-465 calculators: lemierrecalc, scrtraumacalc, murinetyphcalc */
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
  const r0 = x => Math.round(x).toLocaleString("en-US");
  const r1 = x => String(Math.round(x * 10) / 10);

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    lemierrecalc(el, U) {
      build(el, U, "Lemierre syndrome: suspicion and starting doses",
        [["age", "Age (years)", "e.g. 19"], ["wt", "Weight (kg)", "e.g. 55"]],
        [["throat", "Sore throat, ear or tooth infection in the last month"], ["fever", "High fever or rigors"], ["neck", "One-sided neck pain or swelling"], ["lung", "Chest pain, breathlessness, low oxygen or round lung patches"], ["joint", "Hot joint or deep muscle pain"], ["plt", "Low platelets"], ["cns", "Headache with drowsiness, eye signs, weakness or seizure"]],
        (v, g) => {
          const a = v("age"), w = v("wt"), L = [];
          if (n(a) && (a < 0 || a > 110)) return null;
          if (n(w) && (w < 2 || w > 250)) return null;
          if (n(a) && n(w) && a >= 18 && w < 20) return null;
          if (n(a) && n(w) && a < 18 && (w > 20 + 10 * a || w < 1.2 * a)) return null;
          const local = g("neck"), far = g("lung") || g("joint") || g("cns");
          if (g("throat") && g("fever") && (local || far)) L.push("<b>Likely enough to act today.</b> Two sets of blood cultures, antibiotics, contrast CT of neck and chest, and ENT review.");
          else if (g("fever") && (local || far || g("plt"))) L.push("<b>Possible.</b> Ask again about a recent throat, ear or tooth infection. Take blood cultures and arrange same-day review.");
          else if (g("throat") && (local || far)) L.push("<b>Possible.</b> Check temperature and blood tests, examine the neck and review the same day.");
          else L.push("Tick what you find. Few boxes ticked does not exclude the disease.");
          if (g("cns")) L.push("Brain signs: urgent brain and vein imaging, and the higher ceftriaxone dose.");
          if (n(a) && a < 1 / 12) { L.push("Newborn: this tool gives no dose. Ask a paediatrician."); return L; }
          if (n(a) && a >= 18) {
            L.push(g("cns") ? "Ceftriaxone 2 g IV 12-hourly." : "Ceftriaxone 2 g IV once daily.");
            L.push("Metronidazole 500 mg IV 8-hourly (100 mL of 5 mg/mL over 1 hour).");
          } else if (n(a) && n(w)) {
            if (g("cns")) { const d = Math.min(100 * w, 4000); L.push(`Ceftriaxone 100 mg/kg a day = ${r0(d)} mg a day IV${100 * w > 4000 ? " (maximum reached)" : ""}, once daily or split 12-hourly.`); }
            else { const d = Math.min(80 * w, 2000); L.push(`Ceftriaxone 80 mg/kg = ${r0(d)} mg IV once daily${80 * w > 2000 ? " (maximum reached)" : ""}.`); }
            const m = Math.min(7.5 * w, 500); L.push(`Metronidazole 7.5 mg/kg = ${r0(m)} mg IV 8-hourly${7.5 * w > 500 ? " (maximum reached)" : ""}, ${r1(m / 5)} mL of 5 mg/mL over 1 hour.`);
          } else L.push("Enter age, and weight for a child, to see doses.");
          L.push("A memory aid, not a tested score. Check allergy, liver and kidney function.");
          return L;
        });
    },

    scrtraumacalc(el, U) {
      build(el, U, "Scrotal injury: what next?",
        [["ratio", "Blood collection: how many times the size of the other testis?", "e.g. 2"], ["hrs", "Hours since injury or since pain returned", "e.g. 4"], ["wt", "Weight (kg), for antibiotic dose", "e.g. 24"]],
        [["adult", "Adult (18 years or more)"], ["tors", "High or sideways testis, no flow, vomiting, or pain that returned or is too strong"], ["rupt", "Testis outline lost, or cannot be felt"], ["unsure", "Scan unclear, or no scan available and doubt remains"], ["open", "Wound deeper than skin, bullet, stab, bite or skin loss"], ["ureth", "Blood at the urethral opening or cannot pass urine"], ["child", "Child: story missing, changing or does not fit"], ["tet", "Dirty wound and tetanus vaccine unknown or not complete"]],
        (v, g) => {
          const q = v("ratio"), h = v("hrs"), w = v("wt"), L = [];
          if (n(q) && (q < 0 || q > 30)) return null;
          if (n(h) && (h < 0 || h > 8760)) return null;
          if (n(w) && (w < 2 || w > 250)) return null;
          if (g("adult") && n(w) && w < 20) return null;
          if (g("adult") && g("child")) return null;
          const big = n(q) && q > 3;
          const op = g("tors") || g("rupt") || g("unsure") || g("open") || big;
          if (g("tors")) L.push("<b>Treat as torsion.</b> Surgeon and theatre now. Do not wait for a scan.");
          if (g("rupt")) L.push("<b>Possible rupture.</b> Urgent scan only if immediate; otherwise explore.");
          if (g("unsure")) L.push("<b>Doubt remains:</b> exploration is the safe choice.");
          if (big) L.push("<b>Blood collection more than 3 times the other testis:</b> explore and wash out, even if the testis looks whole.");
          if (g("open")) L.push("<b>Open or penetrating injury:</b> cover with wet saline gauze and explore. For an animal bite, start rabies assessment.");
          if (!op && !n(q) && !g("ureth") && !g("child") && !g("tet")) L.push("Tick what you find. If nothing applies, make sure the whole testis was felt or scanned before you call it a bruise, and review in 24–48 hours.");
          else if (!op) L.push(n(q) ? "Blood collection is 3 times or less. Observe only if the testis is clearly whole with good flow. Review in 24–48 hours." : "No reason to operate ticked. Make sure the whole testis was felt or scanned. Review in 24–48 hours.");
          if (n(h) && op) L.push(h > 72 ? "More than 72 hours: the chance of saving the testis is lower, but still refer today." : "Call the surgeon now. Early surgery gives the best chance of saving the testis.");
          if (g("ureth")) L.push("<b>No urethral catheter.</b> Urethrogram or suprapubic drainage.");
          if (g("child")) L.push("Think of abuse. Keep the child safe and follow the child protection route.");
          if (g("tet")) L.push("Tetanus vaccine and immunoglobulin 250 units IM, in different limbs.");
          if (op) {
            if (g("adult")) L.push("Cefazolin before surgery: 2 g IV once.");
            else if (n(w)) L.push(`Cefazolin before surgery (child): 50 mg/kg = ${r0(Math.min(50 * w, 2000))} mg IV once${50 * w > 2000 ? " (maximum reached)" : ""}.`);
            else L.push("Tick adult, or enter a child's weight, for the cefazolin dose.");
          }
          return L;
        });
    },

    murinetyphcalc(el, U) {
      build(el, U, "Murine typhus: doxycycline dose",
        [["wt", "Weight (kg)", "e.g. 18"], ["days", "Days of treatment so far", "e.g. 0"], ["af", "Days without fever so far", "e.g. 0"]],
        [["adult", "Adult"], ["sev", "Severe: low oxygen, shock, drowsy, seizure, kidney failure"], ["vom", "Vomiting, cannot keep tablets down"], ["preg", "Pregnant"], ["eschar", "Eschar found"]],
        (v, g) => {
          const w = v("wt"), d = v("days"), f = v("af"), L = [];
          if (n(w) && (w < 2 || w > 250)) return null;
          if (g("adult") && n(w) && w < 20) return null;
          if (g("preg") && n(w) && w < 30) return null;
          if (n(d) && (d < 0 || d > 60)) return null;
          if (n(f) && (f < 0 || f > 60)) return null;
          if (n(d) && n(f) && f > d + 1) return null;
          if (g("eschar")) L.push("An eschar points to scrub typhus or spotted fever, not murine typhus. Doxycycline still fits.");
          if (g("preg")) {
            L.push(!g("sev") && g("vom") ? "<b>Pregnant and vomiting:</b> admit. Azithromycin 500 mg IV once daily over 1 hour, by mouth when able, 7 days in all. Review in 24–48 hours; the proof for this choice is weak." : g("sev") ? "<b>Pregnant and severe:</b> admit. Decide on doxycycline today with an obstetrician and physician." : "<b>Pregnant, mild:</b> azithromycin 500 mg once daily for 7 days. Review in 24–48 hours; the proof for this choice is weak.");
            if (!g("sev")) return L;
          }
          const big = g("adult") || g("preg") || (n(w) && w >= 45);
          const route = g("sev") || g("vom") ? "IV" : "by mouth";
          if (big) {
            if (g("preg")) L.push("If doxycycline is chosen:");
            if (g("sev")) L.push("First dose: doxycycline 200 mg IV once.");
            L.push(`${g("sev") ? "Then d" : "D"}oxycycline 100 mg twice daily ${route}.`);
          } else if (n(w)) {
            const dose = 2.2 * w, load = 4.4 * w;
            if (g("sev")) L.push(`First dose: 4.4 mg/kg = ${r0(load)} mg IV once.`);
            L.push(`${g("sev") ? "Then d" : "D"}oxycycline 2.2 mg/kg = ${r0(dose)} mg twice daily ${route}.`);
            if (route === "by mouth") L.push(`With a 10 mg/mL mixture (100 mg tablet in 10 mL water): ${r1(dose / 10)} mL twice daily.`);
          } else L.push("Enter weight, or tick adult.");
          if (n(d) && n(f)) L.push(d >= 7 && f >= 3 ? "Seven days done and 3 days without fever: you can stop if the patient is well." : d >= 2 && f < 1 ? "Still fever after 2 days: look for another disease or a complication." : "Continue to at least 7 days and 3 days without fever.");
          else L.push("Length: at least 7 days, and at least 3 days without fever.");
          if (route === "IV" && (big || n(w))) L.push("IV: dilute the dose above to 0.5 mg/mL and give it over at least 1 hour (a 200 mg dose over 2 hours). Never as a fast injection.");
          if (g("sev")) L.push("If scrub typhus is still possible, follow the severe scrub typhus plan: IV doxycycline plus IV azithromycin.");
          if (g("sev")) L.push("Severe: refer, and treat other possible causes such as bacterial meningitis or sepsis.");
          return L;
        });
    }
  });
})();
