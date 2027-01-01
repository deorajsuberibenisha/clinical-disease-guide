/* N-468 calculators: lathcheck, aflacheck, htlvnext
   Every figure used here comes from a source cited on the matching page. */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const build = (el, U, title, nums, checks, empty, fn) => {
    el.innerHTML = `<h4>${title}</h4>${nums.length ? `<div class="row">${nums.map(a => num(...a)).join("")}</div>` : ""}<div class="checks">${checks.map(a => chk(...a)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const out = U.$(".out", el);
    const box = k => U.$(`[data-k=${k}]`, el);
    const v = k => { const i = box(k); return i ? parseFloat(i.value) : NaN; };
    const g = k => box(k).checked;
    const go = () => {
      // half-typed or non-number text in a number box must not be read as "nothing entered"
      const junk = nums.some(a => { const i = box(a[0]); return i && ((i.validity && i.validity.badInput) || (String(i.value).trim() !== "" && !isFinite(Number(i.value)))); });
      const none = nums.every(a => isNaN(v(a[0]))) && checks.every(a => !g(a[0]));
      const r = junk ? null : none ? [empty] : fn(v, g);
      out.innerHTML = ul(r === null ? ["Check values."] : r);
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  };
  const n = x => !isNaN(x);
  const bad = (x, lo, hi) => n(x) && (x < lo || x > hi);
  const r1 = x => Math.round(x * 10) / 10;

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    lathcheck(el, U) {
      build(el, U, "Stiff legs and grass pea: does it fit, and baclofen dose",
        [["mon", "Months with grass pea as the main food", "e.g. 4"], ["age", "Age (years)", "e.g. 19"], ["wt", "Weight (kg)", "e.g. 60"]],
        [["stiff", "Both legs stiff with brisk jerks or upgoing toes"], ["level", "Loss of feeling or a sensory level"], ["blad", "New trouble passing urine or stool"], ["pain", "Back pain, fever, hump or weight loss"], ["flop", "Legs floppy or jerks absent"], ["worse", "Still getting worse after the first weeks"], ["kid", "Kidney disease"]],
        "Enter the months of eating grass pea and tick the findings. For a baclofen dose, enter age and weight.",
        (v, g) => {
          const mon = v("mon"), age = v("age"), wt = v("wt"), L = [];
          if (bad(mon, 0, 600) || bad(age, 0, 110) || bad(wt, 2, 250)) return null;
          const red = [];
          if (g("level")) red.push("loss of feeling");
          if (g("blad")) red.push("bladder or bowel trouble");
          if (g("pain")) red.push("back pain, fever, hump or weight loss");
          if (red.length) L.push("<b>Urgent:</b> " + red.join("; ") + ": treat as cord compression or spinal infection until an MRI of the whole spine shows otherwise. Do this today, even if grass pea was eaten.");
          if (g("flop")) L.push("<b>Urgent.</b> Floppy legs or absent jerks do not fit lathyrism. Think of Guillain-Barré syndrome or cord shock. Check breathing now.");
          if (g("worse")) L.push("Steady worsening does not fit lathyrism. Look again for compression, B12 lack, HTLV-1 and motor nerve disease.");
          const clean = !red.length && !g("flop") && !g("worse");
          if (g("stiff") && clean && n(mon) && mon >= 2) L.push("Lathyrism fits: stiff legs, no warning sign ticked, and about " + r1(mon) + " months of grass pea as the main food. It is still a diagnosis of exclusion: spine imaging, B12, HIV and syphilis tests.");
          else if (g("stiff") && clean && n(mon)) L.push("Grass pea was the main food for under 2 months. Reported cases mostly ate it for longer. Look hard for another cause.");
          else if (g("stiff") && clean) L.push("Stiff legs need a cause. Enter how many months grass pea was the main food, and arrange spine imaging and blood tests.");
          else if (!g("stiff") && n(mon) && mon >= 2) L.push("No stiff legs ticked. Examine the walk, jerks, toes and feeling. Move this person to a mixed diet now, as heavy eating for months is the risk.");
          else if (!g("stiff") && n(mon)) L.push("Examine the walk, jerks, toes and feeling before deciding. Grass pea should never be the main food.");
          // baclofen: no dose while an urgent cause is open or when there is no stiffness to treat
          if (red.length || g("flop")) { L.push("No baclofen dose shown: find the urgent cause first."); return L; }
          if (!g("stiff") && (n(age) || n(wt))) { L.push("No baclofen dose shown: tick stiff legs first. It only eases stiffness."); return L; }
          if (!n(age) && !n(wt)) { L.push("No dose shown: enter age and weight."); return L; }
          if (!n(age)) { L.push("No dose shown: enter the age too."); return L; }
          if (age >= 18) {
            if (g("kid")) L.push("Baclofen with kidney disease: about 5 mg a day in total, with close watch for sleepiness, or avoid it.");
            else L.push("Baclofen by mouth if stiffness causes trouble: 5 mg three times a day for 3 days, then 10 mg three times a day; go up every 3 days only if needed. Most in one dose 20 mg, most in a day 80 mg.");
            if (age >= 65) L.push("Age 65 or over: go up more slowly and watch for falls and confusion.");
          } else if (!n(wt)) L.push("Child: enter the weight for a baclofen dose.");
          else if (g("kid")) L.push("Child with kidney disease: no dose shown. Ask the child specialist.");
          else if (wt < 33) L.push("Under 33 kg: baclofen tablets are not suitable. Ask the child specialist about a liquid.");
          else {
            const cap = age < 8 ? 40 : 60, st = 0.3 * wt, lo = Math.min(cap, 0.75 * wt), hi = Math.min(cap, 2 * wt), tab = Math.max(10, Math.min(15, Math.floor((st + 0.5) / 5) * 5));
            L.push("Child baclofen start: 0.3 mg/kg a day = " + r1(st) + " mg a day. In 5 mg steps give " + tab + " mg a day" + (st >= 20 ? " (held at the adult start)" : "") + ": " + (tab === 15 ? "5 mg three times a day" : "5 mg twice a day") + ". Raise about once a week.");
            L.push("Usual later range: " + r1(lo) + "–" + r1(hi) + " mg a day, split in 2–4 doses. Most in a day at this age: " + cap + " mg (" + cap / 4 + " mg a dose when split in 4).");
          }
          L.push("Never stop baclofen suddenly: reduce over 1–2 weeks.");
          return L;
        });
    },

    aflacheck(el, U) {
      build(el, U, "Jaundice after mouldy food: severity and acetylcysteine bags",
        [["inr", "INR", "e.g. 2.3"], ["glu", "Blood glucose (mg/dL)", "e.g. 48"], ["age", "Age (years)", "e.g. 34"], ["wt", "Weight (kg)", "e.g. 60"]],
        [["conf", "Any confusion, sleepiness or odd behaviour"], ["coma", "Cannot be woken fully, or fits"], ["old", "Known chronic liver disease"], ["para", "Paracetamol overdose or repeated high doses possible"], ["group", "Others ill, a death, or animals dead from the same food"], ["asth", "Asthma"]],
        "Enter the INR and glucose and tick what you see. For acetylcysteine bags, enter age and weight.",
        (v, g) => {
          const inr = v("inr"), glu = v("glu"), age = v("age"), wt = v("wt"), L = [];
          if (bad(inr, 0.5, 20) || bad(glu, 5, 1500) || bad(age, 0, 110) || bad(wt, 2, 250)) return null;
          const conf = g("conf") || g("coma");
          if (n(glu) && glu < 70) L.push("<b>Low sugar (" + r1(glu) + " mg/dL): treat now.</b> " + (n(age) && age < 18 ? "Child: 10% dextrose 5 mL/kg IV" + (n(wt) ? " = " + Math.round(5 * wt > 250 ? 250 : 5 * wt) + " mL" + (5 * wt > 250 ? " (held at 250 mL, the adult amount)" : "") : "; enter the weight for the volume") + ". This is the Bhutan dose for severe malnutrition." : n(age) ? "Adult: 10–25 g of glucose = 100–250 mL of 10% dextrose IV." : "Enter the age for the dose.") + (conf ? "" : " If fully awake and able to drink, sugar by mouth is enough.") + " Test again in 15 minutes.");
          else if (!n(glu)) L.push("Glucose not entered. Check it now: low sugar looks like liver coma.");
          if (g("coma")) L.push("<b>Coma or fits: airway first</b>, head up 30°, no sedative unless needed to control a fit, intensive care.");
          const alf = n(inr) && inr >= 1.5 && conf && !g("old");
          if (!n(inr)) L.push(conf ? "<b>Jaundice with confusion may be acute liver failure.</b> Get an INR now and call the referral hospital without waiting." : "INR not entered: severity cannot be judged. Get it today.");
          else if (alf) L.push("<b>Acute liver failure: INR " + r1(inr) + " with confusion.</b> Intensive care, call JDWNRH now, raise transplant early.");
          else if (inr >= 1.5 && conf) L.push("<b>INR " + r1(inr) + " with confusion in known liver disease:</b> severe. Look for infection or bleeding, and call JDWNRH now.");
          else if (inr >= 1.5) L.push("<b>Severe liver injury: INR " + r1(inr) + ", no confusion ticked.</b> Admit, call JDWNRH, repeat INR twice a day, check the mind every few hours.");
          else if (conf) L.push("INR " + inr + " is below 1.5 but the patient is confused. Look for low sugar, infection, drugs, bleeding in the head. Repeat the INR in 6–12 hours.");
          else L.push("INR " + inr + " is below 1.5 today. This does not exclude getting worse: admit if ill or jaundiced, and repeat the INR next day.");
          // acetylcysteine
          const child = n(age) && age < 18;
          const want = g("para") || (alf && n(age) && !child);
          if (!n(age) && (alf || g("para"))) L.push("Enter the age before any acetylcysteine plan.");
          else if (child && alf && !g("para")) L.push("Child: acetylcysteine is not routine. In the child trial fewer survived without a transplant on it. Use it if paracetamol is possible; otherwise ask the child liver team.");
          else if (want && !n(wt)) L.push("Enter the weight for acetylcysteine bags.");
          else if (want && wt < 5) L.push("Under 5 kg: no studied dose. Ask the child specialist.");
          else if (want) {
            const w = Math.min(wt, 100), d = [150 * w, 50 * w, 100 * w], h = [1, 4, 16];
            const dil = wt <= 20 ? [3 * wt, 7 * wt, 14 * wt] : wt <= 40 ? [100, 250, 500] : [200, 500, 500];
            L.push("Acetylcysteine 200 mg/mL" + (g("para") ? " (paracetamol possible)" : " (option in an adult; unproven in aflatoxin poisoning, best with mild confusion" + (g("coma") ? "; in the adult trial it gave no gain in deep coma, 9% against 22%" : "") + ")") + (wt > 100 ? ". Weight counted as 100 kg" : "") + ". Always dilute in 5% dextrose:");
            d.forEach((mg, i) => { const ml = mg / 200; L.push("Bag " + (i + 1) + ": " + Math.round(mg) + " mg = " + r1(ml) + " mL, added to " + Math.round(dil[i]) + " mL, over " + h[i] + (h[i] === 1 ? " hour" : " hours") + " (about " + Math.round((dil[i] + ml) / h[i]) + " mL an hour)."); });
            L.push("Total " + Math.round(300 * w) + " mg: " + Math.ceil(300 * w / 400 - 1e-9) + " vials of 2 mL (400 mg). " + (wt > 40 ? "The US label uses 1000 mL for bag 3; the Bhutan guideline uses 500 mL." : "Small patient: watch for too much fluid and low sodium."));
            L.push((g("asth") ? "<b>Asthma ticked:</b> higher risk of wheeze; stay with the patient. " : "") + "Watch closely in the first hour. Wheeze, swelling or low pressure: stop and treat as a severe allergic reaction.");
          }
          L.push(g("group") ? "<b>Call public health today.</b> Stop the food for everyone, seal and keep the sack, find others who ate it." : "Ask who else ate the food and whether animals died. Keep the food. Call public health the same day if you suspect mouldy grain.");
          return L;
        });
    },

    htlvnext(el, U) {
      build(el, U, "HTLV-1: what to do next",
        [["age", "Age (years)", "e.g. 58"], ["wt", "Weight (kg)", "e.g. 60"], ["ca", "Corrected calcium (mmol/L)", "e.g. 2.4"]],
        [["scr", "Screening antibody reactive"], ["con", "Confirmed HTLV-1 (blot, line immunoassay or PCR)"], ["ind", "Confirming test unclear or negative"], ["leg", "Stiff or weak legs, or bladder trouble"], ["fast", "Legs clearly worse over weeks to months"], ["node", "Lumps, skin nodules, high lymphocytes or odd cells on film"], ["eye", "Floaters, misty vision or red painful eye"], ["worm", "Strongyloides found or strongly suspected"], ["sick", "Fever, shock, meningitis or severe cough"], ["ster", "Steroid, chemotherapy or transplant planned"], ["preg", "Pregnant or breastfeeding"]],
        "Tick the test results and symptoms. For an ivermectin or prednisolone dose, enter age and weight.",
        (v, g) => {
          const age = v("age"), wt = v("wt"), ca = v("ca"), L = [];
          if (bad(age, 0, 110) || bad(wt, 2, 250) || bad(ca, 0.5, 6)) return null;
          if (g("con") && g("ind")) return ["Check values: the confirming test cannot be both positive and unclear."];
          const con = g("con");
          if (n(ca) && ca > 2.6) L.push("<b>High calcium (" + ca + " mmol/L).</b> " + (con ? "In a carrier this suggests adult T-cell leukaemia or lymphoma. " : "Find the cause. ") + "Saline, kidney tests and the high calcium plan today.");
          if (g("sick") && (g("worm") || con)) L.push("<b>Urgent.</b> Strongyloides may have spread through the body. Cultures, antibiotics that cover gut bacteria, stool and sputum for larvae, and daily ivermectin now.");
          else if (g("sick")) L.push("<b>Urgent.</b> Treat as sepsis first. Think of strongyloides if HTLV-1 is confirmed.");
          if (con) L.push("Infection confirmed. Do a count and film, calcium, LDH, strongyloides antibody and stools, HIV, hepatitis B and C, and syphilis tests. Offer tests to partner, children and mother. No blood donation.");
          else if (g("ind")) L.push("Not confirmed. Do not tell the person they are infected. Send whole blood for PCR and repeat the antibody later. Hold blood donation.");
          else if (g("scr")) L.push("A reactive screen is not a diagnosis, and is often false in our region. Send a western blot, line immunoassay or PCR.");
          else L.push("No test result ticked. " + (g("leg") || g("node") || g("eye") || g("worm") ? "This symptom is a reason to send an HTLV-1 antibody test along with the usual tests." : "Send an antibody test if there is a symptom, a family case or another risk."));
          if (g("leg") || g("fast")) {
            L.push("Legs or bladder: MRI whole spine first, then B12, HIV and syphilis. " + (g("fast") ? "Worse over weeks to months: see a neurologist now." : "Time a 10-metre walk and measure left-over urine, and repeat in 3 months."));
            if (con && g("fast")) {
              if (n(age) && age < 18) L.push("Child: no steroid dose for this disease was found. Ask the child neurologist.");
              else if (!n(age)) L.push("Enter the age before any steroid plan.");
              else L.push("After compression and leukaemia or lymphoma are excluded and strongyloides treated: methylprednisolone 1 g IV once a day for 3–5 days, each over at least 30 minutes; then prednisolone 0.5 mg/kg" + (n(wt) ? " = " + r1(Math.min(0.5 * wt, 55)) + " mg" + (0.5 * wt > 55 ? " (held at 55 mg; the advice is to stay below 60 mg)" : "") : " (enter weight)") + " once a day for up to 14 days, then step down." + (g("preg") ? " Pregnant or breastfeeding: specialist decision." : ""));
            } else if (con && n(age) && age >= 18) L.push("Slowly worse on repeated measures: prednisolone 5 mg once a day can be offered after strongyloides is treated and leukaemia or lymphoma excluded. Not for an unchanged patient." + (g("preg") ? " Pregnant or breastfeeding: specialist decision." : ""));
          }
          if (g("node")) L.push("Lumps, skin nodules or abnormal cells: blood film, flow cytometry, LDH, calcium and biopsy. Blood specialist this week, or today if calcium is high or the patient is ill.");
          if (g("eye")) L.push("Eye doctor within 1–2 days.");
          if (g("worm") || g("sick") && con) {
            if (g("preg")) L.push("Ivermectin: pregnant or breastfeeding, so ask a specialist today. Do not delay treatment of spread disease.");
            else if (!n(wt)) L.push("Enter the weight for the ivermectin dose.");
            else if (wt < 15) L.push("Under 15 kg: ask the child specialist before giving ivermectin.");
            else L.push("Ivermectin 200 micrograms/kg = " + r1(0.2 * wt) + " mg by mouth once a day" + (g("sick") ? ", every day until stool and sputum have been clear for 2 weeks." : " for 1–2 days" + (con ? ", and again after 2 weeks. Then check stool." : ". Check stool at 2–4 weeks.")) + (wt > 80 ? " No upper dose was found in the sources: check with the pharmacist." : "") + " It is not in the Bhutan list.");
          }
          if (g("ster")) L.push("<b>Before steroid, chemotherapy or transplant:</b> test for strongyloides and treat if found or if results will be late. Exclude adult T-cell leukaemia or lymphoma before a steroid. Check HIV, hepatitis B and C, syphilis, TB and sugar.");
          if (g("preg")) L.push(con ? "Feeding: formula if acceptable, possible, affordable, lasting and safe. If not, breastfeed for less than 3 months, then stop fully. Test the baby's antibody at 18 months." : "Feeding: do not stop breastfeeding on an unconfirmed result. Get the confirming test quickly.");
          if (con && !g("leg") && !g("fast") && !g("node") && !g("eye") && !g("worm") && !g("sick") && !(n(ca) && ca > 2.6)) L.push("No symptom ticked: examine walk, jerks, skin, nodes and eyes before calling this a healthy carrier. Then review every 6–12 months.");
          return L;
        });
    }
  });
})();
