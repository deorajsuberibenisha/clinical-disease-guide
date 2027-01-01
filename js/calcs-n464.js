/* N-464 calculators: skullbasecalc, psoascalc, phalanxcalc */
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
  const ok = (x, lo, hi) => !isNaN(x) && x >= lo && x <= hi;
  /* milligrams: whole numbers, rounded down to 5 mg at 50 mg and above so a maximum is never passed */
  const mg = x => x >= 50 ? Math.floor(x / 5 + 1e-9) * 5 : Math.floor(x + 1e-9);
  /* capped dose: says so when the limit, not the weight, sets the number */
  const cap = (x, m) => mg(x) > m ? m + " mg (the limit)" : mg(x) + " mg";
  const ml = x => (Math.floor(x * 10 + 1e-9) / 10).toFixed(1);

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    skullbasecalc(el, U) {
      build(el, U, "Skull base fracture: what to do now", [["age", "Age (years)", "e.g. 34"], ["gcs", "GCS (3–15)", "e.g. 15"], ["leak", "Days the CSF has leaked (0 if no leak)", "e.g. 3"]], [["fever", "Fever, stiff neck or new confusion"], ["open", "Open or penetrating wound"], ["palsy", "Face was fully weak from the first moment"], ["neuro", "Weakness, eye sign or stroke that the CT does not explain"], ["ct", "CT done: no bleed and no air in the skull"], ["vacc", "Already had PCV20 or PCV21"]], (v, g) => {
        const a = v("age"), c = v("gcs"), d = v("leak"), L = [];
        if (!ok(a, 0, 110) || !ok(c, 3, 15) || c % 1 !== 0 || !ok(d, 0, 365)) return null;
        L.push("No tube through the nose. Use the mouth for an airway or a stomach tube. Protect the neck.");
        if (c < 13) L.push("GCS " + c + ": <b>severe or moderate head injury.</b> Secure the airway by mouth if needed, urgent CT, neurosurgeon now.");
        else if (c < 15) L.push("GCS " + c + ": CT within 1 hour, hospital stay, repeat GCS often.");
        if (g("fever")) L.push("<b>Treat as meningitis now.</b> Blood cultures first. " + (a >= 16 ? "Vancomycin 15 mg/kg IV every 12 hours with ceftazidime 2 g or meropenem 2 g IV every 8 hours. If you only have ceftriaxone, give 2 g IV every 12 hours." : a < 0.25 ? "Under 3 months: get the dose from the child or newborn specialist now." : "Vancomycin 15 mg/kg IV every 6 hours with ceftazidime 50 mg/kg (no more than 2 g) or meropenem 40 mg/kg (no more than 2 g) IV every 8 hours. If you only have ceftriaxone, give 100 mg/kg IV once a day, no more than 4 g. Call the child specialist."));
        else if (g("open")) L.push("Open or penetrating wound: give an antibiotic and tetanus cover, and call the neurosurgeon.");
        else L.push("No routine antibiotic for a closed fracture" + (d > 0 ? ", even with a leak" : "") + ". Watch temperature and neck.");
        if (d > 7) L.push("Leak for " + d + " days, more than 7: <b>ask the neurosurgeon about repair.</b>");
        else if (d > 0) L.push("Leak: head up 30°, no nose blowing or straining. Plan repair if it goes past 7 days.");
        if (d > 0) L.push(g("vacc") ? "Pneumococcal vaccine already given: no further dose now." : "A leak is a reason for pneumococcal vaccine. Choose by age and past doses in the table.");
        if (g("palsy")) L.push("Full facial weakness from the start: ENT today; the nerve may be cut or crushed. Protect the eye.");
        L.push(g("neuro") ? "<b>CT angiography now:</b> a torn neck artery can explain this." : "Ask for CT angiography of the neck and skull base arteries" + (a < 16 ? " if a child score, neck sign or nerve sign points to it." : "."));
        if (a < 18 && c === 15 && d === 0 && g("ct") && !g("fever") && !g("open") && !g("palsy") && !g("neuro")) L.push("Simple fracture in a child: home may be possible if drinking well, seen by the right specialist, with sure follow-up and a short way back.");
        else if (!g("ct")) L.push("CT is not done or not clear: do it, or refer today.");
        return L;
      });
    },

    psoascalc(el, U) {
      build(el, U, "Psoas abscess: plan and first doses", [["age", "Age (years)", "e.g. 30"], ["wt", "Weight (kg)", "e.g. 60"], ["cm", "Largest size on scan (cm)", "e.g. 6"]], [["sep", "Sepsis: low pressure, fast breathing or confusion"], ["many", "Several pockets"], ["bowel", "Bowel source or gas"], ["mrsa", "MRSA likely, or severe penicillin allergy"], ["tb", "TB clues: weeks of pain, weight loss, spine disease, cool swelling"], ["cord", "Weak legs, numb saddle area or no urine"]], (v, g) => {
        const a = v("age"), w = v("wt"), s = v("cm"), L = [];
        if (!ok(a, 0.1, 110) || !ok(w, 2.5, 250) || !ok(s, 0.3, 40)) return null;
        if (a >= 16 && w < 20) return null;
        if (a < 1 && w > 16) return null;
        if (a < 8 && w > 70) return null;
        const child = a < 16 && w < 50;
        if (g("cord")) L.push("<b>MRI and spinal surgeon today.</b>");
        if (g("sep")) L.push("<b>Sepsis: cultures and antibiotics now, drain the same day.</b> Piperacillin-tazobactam or meropenem is preferred here; see the sepsis page.");
        L.push(s >= 5 || g("many") || g("sep") ? s + " cm" + (g("many") ? ", several pockets" : "") + ": drain by needle or pigtail. No trial sets an exact size." : s + " cm: medicines alone may work if the patient is well. Aspirate if safe to find the germ. Scan again in about a week.");
        L.push("Pus for Gram stain, culture, GeneXpert and TB culture; blood cultures first.");
        if (a < 0.25) { L.push("Under 3 months: call the neonatal or child specialist for doses. None are given here."); return L; }
        const D = [];
        if (g("mrsa")) D.push(child ? "vancomycin 15 mg/kg: " + cap(15 * w, 500) + " IV every 6 hours over at least 1 hour (limit 2 g a day without drug levels)" : "vancomycin " + (w < 50 ? "15–20 mg/kg = " + mg(15 * w) + "–" + mg(20 * w) + " mg" : w < 75 ? "1 g" : "1–1.5 g") + " IV every 12 hours over at least 1 hour" + (g("sep") ? " (in sepsis the first dose is 25–30 mg/kg once, over 2 hours)" : ""));
        else D.push(child ? "cloxacillin 50 mg/kg: " + cap(50 * w, 2000) + " IV every 6 hours" : "cloxacillin 2 g IV every 6 hours");
        D.push(child ? "ceftriaxone 80 mg/kg: " + cap(80 * w, 2000) + " IV once a day" : "ceftriaxone 2 g IV once a day");
        if (g("bowel")) D.push(child ? "metronidazole 7.5 mg/kg: " + cap(7.5 * w, 500) + " every 8 hours" : "metronidazole 500 mg every 8 hours");
        L.push((g("sep") ? "If those are not in stock: " : "First choice: ") + D.join("; ") + ".");
        if (g("mrsa")) L.push("If the allergy to penicillin was severe, ask a senior before ceftriaxone.");
        if (!child && w < 40) L.push("Low body weight: check each adult dose with a senior.");
        L.push("Doses are for normal kidneys.");
        if (g("tb")) L.push("TB is likely: chest X-ray, MRI spine, HIV test. Start TB treatment when confirmed, or with the TB doctor if the picture is clear.");
        if (g("bowel")) L.push("Look for Crohn disease, appendix, diverticulum or bowel TB.");
        return L;
      });
    },

    phalanxcalc(el, U) {
      build(el, U, "Finger fracture: ring block limit and plan", [["age", "Age (years)", "e.g. 30"], ["wt", "Weight (kg)", "e.g. 60"], ["pc", "Lidocaine strength (%): 1 or 2", "e.g. 2"], ["ang", "Angle on X-ray (degrees)", "e.g. 5"]], [["rot", "Finger crosses or turns in a fist"], ["open", "Open wound at the fracture"], ["nail", "Child: blood at the nail fold or nail lifted"], ["joint", "Joint surface broken or out of line"], ["slant", "Slanting, spiral, many pieces, or short by more than 2 mm"], ["cold", "Finger white, cold or numb"]], (v, g) => {
        const a = v("age"), w = v("wt"), p = v("pc"), x = v("ang"), L = [];
        if (!ok(a, 0.1, 110) || !ok(w, 2.5, 250) || (p !== 1 && p !== 2) || !ok(x, 0, 120)) return null;
        if (a >= 16 && w < 20) return null;
        if (a < 1 && w > 16) return null;
        if (a < 8 && w > 70) return null;
        if (g("cold")) L.push("<b>Straighten gently now,</b> then X-ray. Call the surgeon if the colour does not return.");
        if (a < 3) L.push("Under 3 years: use the least that works, with a senior.");
        const per = 3, M = Math.min(200, per * w);
        L.push("Plain lidocaine limit: " + per + " mg/kg × " + w + " kg" + (per * w > 200 ? " is above the cap, so " : " = ") + "<b>" + Math.floor(M + 1e-9) + " mg = " + ml(M / (p * 10)) + " mL of " + p + "%</b> in total. One finger needs up to 2 mL on each side" + (a < 12 ? ", less in a small child" : "") + ". No adrenaline.");
        const seym = g("nail") && a < 18;
        if (seym) L.push("<b>Treat as a Seymour fracture:</b> antibiotic today, tetanus cover, wash, free the trapped nail bed, straighten and splint.");
        else if (g("open")) L.push("<b>Open fracture:</b> wash, tetanus cover, antibiotic as in the table, splint, surgeon today.");
        if (g("rot")) L.push("<b>Rotated:</b> reduce under ring block. If any turn remains, refer for fixation.");
        if (g("joint") || g("slant")) L.push("Joint, slanting or short fracture: splint and refer to an orthopaedic surgeon within days.");
        if (!g("rot") && !g("joint") && !g("slant") && !g("open") && !seym) {
          L.push(x < 10 ? "Under 10° and not rotated: tape to the next finger for 3–4 weeks and move. Tip fractures need a cap splint instead." : x + "°: reduce under ring block, then gutter splint about 4 weeks with the knuckle bent 70–90°." + (a < 16 && x < 30 ? " In a growing child a bend seen only from the side, near the growth plate, may be accepted up to 30°; ask a senior." : ""));
        } else if (x >= 10) L.push("Angle " + x + "° also needs correcting.");
        L.push("X-ray again in " + (a < 16 ? "5–7" : "7–10") + " days and repeat the fist test.");
        return L;
      });
    }
  });
})();
