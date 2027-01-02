/* N-474 calculators: pattern hair loss treatment check, shedding check with iron dose, appendix mass plan. Sources are on each page. */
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
  const mismatch = (a, w) => n(a) && n(w) && ((a >= 16 && w < 25) || (a >= 10 && w < 12) || (a >= 2 && w < 6) || (a < 1 && w > 16) || (a < 5 && w > 40) || (a < 10 && w > 90));
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
    agahaircalc(el, U) {
      build(el, U, "Pattern hair loss: which medicine is safe to discuss?",
        [["age", "Age (years)", "e.g. 34"], ["psa", "PSA on finasteride or dutasteride, if known (ng/mL)", "e.g. 2.1"]],
        [["male", "Man"], ["female", "Woman"], ["odd", "Patches, scale, scar, pain or sudden loss"], ["preg", "Pregnant, trying for a baby, or breastfeeding"], ["contra", "Woman: reliable contraception, or after menopause"], ["andro", "Woman: irregular periods, marked acne, new body hair or deeper voice"], ["mood", "Depression or self-harm, now or in the past"], ["partner", "Pregnant woman in the home"], ["heart", "Heart failure, recent heart attack, past fluid round the heart or pericarditis, severe valve disease, or phaeochromocytoma"], ["bp", "Rhythm problem, blood pressure below 90/60, or 3 or more blood pressure drugs"], ["kid", "Kidney disease or high potassium"], ["ace", "On ACE inhibitor, ARB, potassium or regular anti-inflammatory painkiller"]],
        (v, g) => {
          const a = v("age"), p = v("psa"), L = [];
          if (bad(a, 0, 110) || bad(p, 0, 5000)) return null;
          if (g("male") && g("female")) return ["Tick man or woman, not both."];
          if (g("male") && (g("preg") || g("contra") || g("andro"))) return ["You ticked man and also a question meant for women. Check the boxes."];
          if (g("odd")) return ["<b>This may not be pattern hair loss.</b> Find the cause or refer before any treatment."];
          if (!n(a) || (!g("male") && !g("female"))) return ["Enter the age and tick man or woman. No advice is given until then."];
          if (g("andro")) L.push("<b>Test testosterone and DHEAS first.</b> Fast change or a deep voice: refer early.");
          if (a < 18) { L.push("Under 18: refer to a dermatologist. Minoxidil scalp labels say not under 18. No finasteride. No dose is given here."); return L; }
          if (g("preg")) { L.push("<b>Pregnancy, trying, or breastfeeding: no minoxidil, spironolactone, finasteride or dutasteride.</b>"); return L; }
          const m = g("male");
          L.push((m ? "First: minoxidil 5% foam half a capful, or 5% solution, on the scalp twice a day." : "First: minoxidil on the scalp, 2% solution 1 mL twice a day, or 5% foam half a capful once a day.") + " Judge at 6 months." + (g("heart") || g("bp") ? " Ask a doctor about the heart first." : ""));
          if (m) {
            if (g("mood")) L.push("<b>Finasteride and dutasteride: avoid.</b> Finasteride can cause thoughts of suicide. Dutasteride carries the same warning.");
            else L.push("Finasteride 1 mg once a day can be discussed. Tell him about mood, sexual effects and the PSA change." + (a > 40 ? " Take a PSA first." : ""));
            if (g("partner")) L.push("<b>Pregnant woman at home:</b> no cut, crushed or leaking finasteride or dutasteride. She must not touch them.");
            if (n(p)) L.push("PSA " + r1(p) + " on finasteride or dutasteride counts as about <b>" + r1(p * 2) + " ng/mL</b> after 3\u20136 months of use. Any confirmed rise needs a check, even in the normal range.");
          } else {
            if (n(p)) L.push("PSA is a test for men. Clear that box.");
            if (g("kid")) L.push("<b>Spironolactone: no.</b> Kidney disease or high potassium.");
            else if (!g("contra")) L.push("<b>Spironolactone: not without reliable contraception.</b> It can harm a male baby.");
            else L.push("Spironolactone 25 mg once a day can be discussed. Potassium and creatinine before, at 1 week, and after each rise." + (g("ace") ? " <b>Your other medicine raises potassium too: specialist advice first.</b>" : "") + (a > 45 ? " Over 45: keep testing, high potassium is more common." : ""));
            L.push("Finasteride and dutasteride: not for women who could become pregnant. Specialist only after menopause.");
          }
          if (g("heart")) L.push("<b>Minoxidil tablets: no.</b>");
          else if (g("bp") || g("kid")) L.push("<b>Minoxidil tablets: only after a heart or kidney doctor agrees.</b>");
          else L.push("Minoxidil tablets are off-label, for a specialist to start low (" + (m ? "2.5 mg once a day, 5 mg at most" : "0.5\u20130.625 mg once a day, 2.5 mg at most") + "). Stop for swelling, breathlessness, chest pain or fainting.");
          return L;
        });
    },
    teshedcalc(el, U) {
      build(el, U, "Hair shedding: likely cause, tests and iron dose",
        [["wk", "Weeks since the fever, birth, surgery or other trigger", "e.g. 11"], ["mo", "Months of shedding", "e.g. 1"], ["pull", "Most hairs on one pull (about 40 held)", "e.g. 5"], ["fer", "Ferritin (\u00b5g/L), if known", "e.g. 18"], ["age", "Age (years)", "e.g. 32"], ["wt", "Weight (kg), for a child", "e.g. 15"]],
        [["patch", "Bare patches, scale, scar, pus or broken hairs"], ["top", "Wider parting on top than at the back"], ["inf", "Fever or inflammation now"], ["ida", "Low haemoglobin for age and altitude"], ["syph", "Rash, genital sore, moth-eaten gaps or risk of syphilis"], ["haem", "Haemochromatosis, haemolytic anaemia or regular transfusions"]],
        (v, g) => {
          const w = v("wk"), m = v("mo"), p = v("pull"), f = v("fer"), a = v("age"), k = v("wt"), L = [];
          if (bad(w, 0, 520) || bad(m, 0, 600) || bad(p, 0, 60) || bad(f, 0, 100000) || bad(a, 0, 110) || bad(k, 1.5, 250) || mismatch(a, k)) return null;
          if (g("patch")) L.push("<b>Not simple shedding.</b> Look for ringworm, alopecia areata, scar or hair pulling. Test or refer.");
          if (g("syph")) L.push("<b>Do a syphilis test.</b>");
          if (!n(w) && !n(m) && !n(p) && !n(f)) { L.push("Enter the weeks since a trigger and the months of shedding. Nothing can be said about the cause until then."); return L; }
          const before = n(w) && n(m) && m * 4.35 > w + 1;
          if (n(w) && !g("patch") && !before) {
            if (w < 4) L.push("Less than 4 weeks is early for this condition. Cancer drugs, poison and alopecia areata act faster. Look for an older trigger too.");
            else if (w <= 22) L.push("The timing fits telogen effluvium (usually 2\u20135 months after the trigger, sooner after COVID-19).");
            else L.push("The trigger is old. Look for a newer one, or a cause that is still there.");
          }
          if (before) L.push("Shedding began before this trigger. Look for an older one, or another cause.");
          if (!n(w)) L.push("No trigger entered: do blood count, ferritin and TSH" + (n(a) && a < 13 ? "" : ", and a syphilis test") + ", and review all medicines.");
          if (n(m)) L.push(m > 6 ? "<b>More than 6 months: chronic form.</b> Repeat the tests, think of pattern loss, and consider a dermatologist." : "Under 6 months: most settle within 3\u20136 months. Review at 3 months.");
          if (n(p)) L.push(p <= 2 ? "Pull test normal (2 or fewer)." : p <= 6 ? "Pull test doubtful (3\u20136). Repeat at the top, sides and back." : "Pull test clearly abnormal (more than 6). Look at the roots for white bulbs.");
          if (g("top")) L.push("Wider parting on top: pattern hair loss may be present as well.");
          const low = n(f) && f < 30, maybe = n(f) && f >= 30 && f < 100 && g("inf");
          if (n(f)) L.push(low ? "<b>Ferritin below 30: iron is low.</b> Treat and find the cause." : maybe ? "Ferritin 30\u201399 with inflammation: iron may still be low. Repeat when well." : "Ferritin does not show iron lack. No iron for hair." + (g("inf") ? "" : " If there is fever or inflammation, tick the box."));
          if (g("ida") && !low) L.push("Low haemoglobin needs its own work-up. Iron only if iron lack is shown or likely.");
          if (low) {
            if (g("haem")) L.push("<b>No iron tablets before specialist advice.</b>");
            else if (!n(a)) L.push("Enter the age for an iron dose.");
            else if (a < 0.5) L.push("Under 6 months: ask a children's doctor for the dose.");
            else if (a < 13) {
              if (!n(k)) L.push("Enter the child's weight for an iron dose.");
              else { const d = Math.min(3 * k, 60); L.push("Iron " + r1(d) + " mg once a day (3 mg/kg, never above 60 mg)" + " = " + r1(d / 20) + " mL of a syrup with 20 mg iron per mL. Read the bottle: strengths differ. Bhutan sources give other doses (IMNCI 4\u20138 mg/kg; formulary 1\u20132 mg/kg, 15 mg at most). Recheck blood count at 1 month."); }
            } else L.push("1 iron and folic acid tablet (60 mg iron) every other day or once a day. Ceiling here: 1 tablet a day." + (n(k) && k < 20 ? " Weight is low: ask a doctor first." : ""));
            if (!g("haem")) L.push("Keep iron away from children. An overdose can kill.");
          }
          return L;
        });
    },
    appmasscalc(el, U) {
      build(el, U, "Appendix mass: urgency, drain and first antibiotic dose",
        [["age", "Age (years)", "e.g. 46"], ["wt", "Weight (kg)", "e.g. 58"], ["cm", "Abscess on scan, widest (cm); 0 if solid lump", "e.g. 6"], ["hr", "Hours of antibiotics so far", "e.g. 0"]],
        [["perit", "Guarding all over the belly, or free gas"], ["shock", "Shock, confusion or little urine"], ["worse", "Fever, pain, lump or vomiting not improving"], ["preg", "Pregnant"], ["mucus", "Mucus from the needle, or a smooth cyst on the scan"], ["long", "Weeks of weight loss, sweats, diarrhoea, or TB contact"], ["allergy", "Serious penicillin or cephalosporin allergy"], ["kid", "Kidney disease"]],
        (v, g) => {
          const a = v("age"), k = v("wt"), c = v("cm"), h = v("hr"), L = [];
          if (bad(a, 0, 110) || bad(k, 1.5, 250) || bad(c, 0, 30) || bad(h, 0, 2000) || mismatch(a, k)) return null;
          if (g("preg") && n(a) && (a < 9 || a > 60)) return null;
          const red = g("perit") || g("shock"), soft = "If the belly is soft away from the lump: ";
          if (red) L.push("<b>Operate now: call the surgeon.</b> Drip, antibiotics and quick resuscitation first. Do not treat this as a quiet lump.");
          else if (g("preg")) L.push("<b>Pregnant: surgeon and obstetrician now.</b> Antibiotics alone often fail. Operation is usually advised.");
          if (g("mucus")) L.push("<b>Possible tumour with mucus.</b> No more needling. CT and a surgeon.");
          if (g("long")) L.push("Long story: look for TB, Crohn disease and cancer before steroids or TB treatment.");
          if (!n(a) || !n(k)) { L.push("Enter age and weight for doses" + (n(c) ? "" : ", and the scan size for the drain") + "."); }
          if (!red && !g("preg") && !g("mucus")) {
            if (!n(c)) L.push("Scan not entered. A scan is needed in everyone with more than 3 days of symptoms.");
            else if (c > 5) L.push(soft + "<b>over 5 cm, antibiotics and a drain.</b>");
            else if (c >= 3) L.push(soft + "3\u20135 cm, antibiotics. Drain if unwell, or not better in 24\u201348 hours.");
            else L.push(soft + "no abscess, or under 3 cm, means antibiotics in hospital and no drain at first.");
            if (g("worse")) L.push(n(h) && h >= 24 ? "<b>Not better after " + r0(h) + " hours: scan again today and call the surgeon.</b>" : "Not improving: examine again within hours. Call the surgeon if it spreads or lasts past 24\u201348 hours of antibiotics.");
          }
          if (n(a) && n(k)) {
            const adult = a >= 18;
            if (a < 0.25) L.push("Under 3 months: no dose is given here. Call a children's surgeon.");
            else {
              const met = Math.min(7.5 * k, 500);
              if (g("allergy")) L.push(adult ? (g("preg") ? "Allergy in pregnancy: ask a specialist for the antibiotic." : "Allergy: ciprofloxacin 400 mg IV over 60 minutes every 12 hours + metronidazole " + r0(met) + " mg IV every 8 hours." + (g("kid") ? " Kidney disease: check the ciprofloxacin dose." : "")) : "Allergy in a child: ask a specialist for the antibiotic.");
              else {
                const cef = adult ? 2000 : Math.min(80 * k, 2000);
                L.push("Ceftriaxone <b>" + r0(cef) + " mg</b> once a day as a drip over 30 minutes (ceiling 2,000 mg a day) + metronidazole <b>" + r0(met) + " mg</b> = " + r0(met / 5) + " mL of 5 mg/mL every 8 hours as a drip (ceiling 500 mg a dose).");
                L.push("Ceftriaxone: never with Ringer's lactate or calcium in the same line.");
                if (adult && !g("preg") && !g("kid")) L.push("Bhutan first choice instead: ampicillin 1 g every 6 hours + the same metronidazole + gentamicin " + (k > 90 ? "5 mg/kg of <b>lean</b> weight (work it out with a pharmacist)" : r0(5 * k) + " mg") + " once a day over at least 30 minutes, if the kidney test is normal.");
                if (g("kid") || g("preg")) L.push("No gentamicin.");
                if (g("preg")) L.push("First 3 months: the Bhutan formulary says not to give metronidazole. Ask the obstetrician.");
              }
              L.push("Length: about 7 days if not drained, 5 days if drained and well.");
            }
          }
          if (n(a) && a >= 0.25 && !red && !g("preg") && !g("mucus")) {
            if (a >= 35) L.push("<b>35 or over: plan appendix removal at 6\u201312 weeks and a colon check at 6\u20138 weeks.</b> A tumour can hide here.");
            else L.push(g("long") ? "Long story: decide on a later operation after the tests." : a < 18 ? "Child: watching is safe for most if well. Decide with the family. Explain the signs of return." : "Under 35: no routine later operation if well. Explain the signs of return.");
          }
          return L;
        });
    }
  });
})();
