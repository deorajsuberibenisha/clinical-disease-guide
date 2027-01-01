/* N-472 calculators: tpedeccalc (diethylcarbamazine dose for lung filarial allergy), bakercystcalc (swelling behind the knee: what to do first), epidcystcalc (skin cyst: leave, scan, drain or remove, and lidocaine ceiling). Sources are on each page. */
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

    tpedeccalc(el, U) {
      build(el, U, "Lung filarial allergy: does it fit, and diethylcarbamazine dose",
        [["age", "Age (years)", "e.g. 34"], ["wt", "Weight (kg)", "e.g. 50"], ["eos", "Blood eosinophils (cells per µL)", "e.g. 8500"], ["ige", "Total IgE (IU/mL)", "e.g. 2400"]],
        [["cit", "Tablet label says citrate"], ["base", "Tablet label says base (for example 100 mg base)"],
         ["preg", "Pregnant or breastfeeding"], ["afr", "Lived in or visited Central or West Africa, or eye worm or skin nodules"],
         ["epi", "Epilepsy"], ["ckd", "Kidney disease"], ["ster", "Steroid being given or planned"]],
        (v, g) => {
          const a = v("age"), w = v("wt"), e = v("eos"), i = v("ige"), L = [];
          if (bad(a, 0, 110) || bad(w, 2, 250) || bad(e, 0, 200000) || bad(i, 0, 200000) || mismatch(a, w)) return null;
          if (g("cit") && g("base")) return ["Tick only one: citrate or base. Read the tablet label."];
          if (g("preg") && n(a) && (a < 10 || a > 60)) return null;
          if (![a, w, e, i].some(n) && !["cit", "base", "preg", "afr", "epi", "ckd", "ster"].some(g)) return ["Enter age, weight, eosinophil count and IgE, and tick the salt on the tablet label. Nothing entered does not mean the disease is absent."];
          if (n(e)) {
            if (e < 100) L.push("Eosinophils under 100: check the unit. Enter cells per µL (3 × 10⁹/L is 3000).");
            else if (e > 3000) L.push("Eosinophils above 3000: this fits. It is not proof; worms, drugs, mould allergy, vasculitis and blood disease can do the same.");
            else L.push("Eosinophils 3000 or less: this is below the usual cut-off. Repeat in the daytime, ask about recent steroids, and look for another cause.");
          }
          else L.push("No eosinophil count entered: do not treat without one.");
          if (n(i)) L.push(i > 1000 ? "IgE above 1000: fits, but mould allergy and worms can also reach this level." : "IgE 1000 or less: the usual criteria are not met. Think again before treating.");
          if (g("ster")) L.push("<b>Steroid: treat or exclude Strongyloides first.</b> Steroids can turn a silent worm infection into a deadly one.");
          const stop = [];
          if (g("afr")) stop.push("Africa or eye worm ticked: no diethylcarbamazine until loiasis (midday blood film) and river blindness are excluded");
          if (g("preg")) stop.push("pregnant or breastfeeding: do not give it; ask a specialist");
          if (n(a) && a <= 1.5) stop.push("18 months or younger: outside the age range of the dose; ask a children's specialist");
          if (g("ckd")) stop.push("kidney disease: the dose must be lower, but the label gives no figure; ask a specialist");
          if (stop.length) { L.push("<b>Do not give the dose yet.</b> " + stop.join("; ") + "."); return L; }
          if (!n(a) || !n(w)) { L.push("Enter age and weight for the dose."); return L; }
          if (!g("cit") && !g("base")) { L.push("Tick citrate or base to get the dose. The same weight needs twice as many milligrams of citrate as of base."); return L; }
          const mk = g("cit") ? 6 : 3, cap = g("cit") ? 780 : 400, raw = mk * w, day = Math.min(raw, cap);
          if (!n(e) || e <= 3000 || (n(i) && i <= 1000)) L.push("<b>The usual criteria are not shown above.</b> Use the dose below only if a specialist has confirmed the disease.");
          L.push(`<b>Full dose: ${r0(day)} mg a day by mouth = ${r0(day / 3)} mg three times a day after food</b>, for 14–21 days (${mk} mg/kg a day as ${g("cit") ? "citrate" : "base"}${raw > cap ? ", held at the ceiling" : ""}).`);
          L.push(`Ceiling: ${cap} mg a day, ${r0(cap / 3)} mg a dose (${g("cit") ? "worked out from 400 mg base" : "manufacturer's limit"}). Round down to a part of a tablet you can measure.`);
          L.push(`Day 1: start low, about ${r0(day / 6)} mg in the whole day, and reach the full dose over 2–3 days.`);
          if (a < 18) L.push("Child: give the first doses under supervision. Weigh again before the course.");
          if (g("epi")) L.push("Epilepsy: the label advises caution. Ask a specialist first.");
          L.push("The medicine is not in the Bhutan 2025 list. Before the first dose confirm that the patient has never lived in a loiasis or river blindness area.");
          return L;
        });
    },

    bakercystcalc(el, U) {
      build(el, U, "Swelling behind the knee: what to do first",
        [["age", "Age (years)", "e.g. 58"]],
        [["lump", "Soft lump behind the knee, firm when straight and softer when bent"], ["calf", "Calf swelling, calf pain or sudden snap"],
         ["comp", "Severe or rising pain, tight calf, pain on moving the toes, numb or weak foot"], ["cold", "Cold or pale foot, or weak foot pulses"], ["puls", "Lump pulses"],
         ["fev", "Fever, hot red knee, or very painful to move"], ["chest", "Breathlessness, chest pain or fainting"],
         ["hard", "Hard, fixed or growing lump, night pain, or not at the inner side"], ["ac", "On a blood thinner"], ["scan", "Scan shows a simple cyst and no clot"]],
        (v, g) => {
          const a = v("age"), L = [];
          if (bad(a, 0, 110)) return null;
          const any = ["lump", "calf", "comp", "cold", "puls", "fev", "chest", "hard", "ac", "scan"].some(g);
          if (!any) return ["Enter the age and tick what you found. Nothing ticked does not mean it is a harmless cyst."];
          if (g("chest")) L.push("<b>Emergency: possible lung clot.</b> Oxygen if low, call for help, follow the clot page.");
          if (g("comp")) L.push("<b>Emergency: possible compartment syndrome.</b> Open all tight dressings to the skin, call the surgeon now. Good pulses do not exclude it." + (g("ac") ? " Hold the next blood thinner dose and get senior advice." : ""));
          if (g("cold")) L.push("<b>Emergency: possible blocked artery.</b> Check both feet with a Doppler and call the surgeon now.");
          if (g("puls")) L.push("<b>Do not put a needle in it.</b> Possible aneurysm of the artery: Doppler scan and surgical advice.");
          if (g("fev")) L.push("<b>Possible infected joint.</b> Take fluid from the knee joint for cells and culture the same day, before antibiotics if the patient is stable.");
          if (g("hard")) L.push("<b>Not a typical Baker cyst.</b> Scan soon; do not drain or cut it before the scan.");
          if (L.length) return L;
          if (g("calf") && !g("scan")) { L.push("<b>Treat as a possible leg clot until a scan shows otherwise.</b> Work out the Wells score and get a duplex scan. A cyst and a clot can be present together."); if (g("ac")) L.push("On a blood thinner: also look for bleeding into the calf."); return L; }
          if (g("calf") && g("scan")) { L.push("Ruptured or leaking cyst is likely. Rest, ice, compression if the foot pulses are good, raise the leg, pain relief. Review in 24–48 hours for a tight calf." + (g("ac") ? " On a blood thinner the risk of calf bleeding is higher: check the level and review sooner." : "")); return L; }
          if (!g("lump") && !g("scan")) { L.push("A blood thinner alone does not explain the swelling. Examine the back of the knee and the calf, then tick what you find."); return L; }
          if (!n(a)) { L.push("Enter the age: children and adults are managed differently."); return L; }
          if (a < 16) L.push("Child: most cysts shrink without treatment, often over years. " + (g("scan") ? "No needle and no operation if it does not trouble the child." : "Confirm with one ultrasound that it is a simple cyst.") + " Check for arthritis, loose joints and bleeding disorder.");
          else { L.push((g("scan") ? "" : "Confirm with ultrasound. ") + "Look for the knee problem that feeds the cyst, and treat that first."); L.push("No symptoms: no treatment. Troublesome after treating the knee: guided drainage with steroid, by someone trained."); }
          L.push("Come back at once for a swollen calf, rising pain, fever or a cold foot.");
          return L;
        });
    },

    epidcystcalc(el, U) {
      build(el, U, "Skin cyst: leave, scan, drain or remove, and the lidocaine ceiling",
        [["age", "Age (years)", "e.g. 30"], ["wt", "Weight (kg)", "e.g. 60"], ["size", "Widest size (cm)", "e.g. 2"]],
        [["mid", "On the midline of the face or scalp, the nose, the temple, or by the eyebrow"], ["birth", "Present since birth or early childhood"],
         ["grow", "Growing fast, hard, fixed, ulcerated, or bleeding"], ["red", "Red, hot, painful or draining"],
         ["sys", "Fever, fast pulse or breathing, or spreading redness"], ["imm", "Weak immunity"],
         ["many", "Many cysts, or jaw or skull bumps, or family bowel polyps"], ["both", "It troubles the patient, and removal is wanted"]],
        (v, g) => {
          const a = v("age"), w = v("wt"), s = v("size"), L = [];
          if (bad(a, 0, 110) || bad(w, 2, 250) || bad(s, 0.1, 40) || mismatch(a, w)) return null;
          const any = ["mid", "birth", "grow", "red", "sys", "imm", "many", "both"].some(g);
          if (!any && ![a, w, s].some(n)) return ["Enter age, weight and size, and tick what you found. Nothing ticked does not mean the lump is harmless."];
          const child = n(a) && a < 18;
          let hold = false;
          if (g("mid") && (child || g("birth") || !n(a))) { hold = true; L.push("<b>Do not cut, squeeze or put a needle in it.</b> It may reach the brain. MRI first, then a specialist."); }
          else if (g("mid")) { hold = true; L.push("Lump at one of these sites in an adult: ask about a pit, hair or a lump since childhood. Scan before any cut if there is doubt."); }
          else if (g("birth")) { hold = true; L.push("Lump since birth or early childhood: think of a dermoid cyst. Scan before removal."); }
          if (g("grow") || (n(s) && s > 5)) { hold = true; L.push("<b>Scan before surgery.</b> " + (g("grow") ? "Fast growth, a hard or fixed lump, or an ulcer can be cancer." : "Larger than 5 cm.") + " Urgent ultrasound; refer if it is not a plain cyst."); }
          if (g("many")) L.push("Ask about bowel polyps and bowel cancer in the family, look for jaw and skull bumps, and refer for bowel assessment.");
          if (g("sys")) L.push("<b>Spreading or whole-body infection.</b> Start an antibiotic and check for sepsis. " + (hold ? "The surgeon decides on drainage after the scan." : "Drain if there is pus."));
          else if (g("red")) L.push((hold ? "Inflamed: ask the surgeon today about drainage; do not open it here first. Antibiotics are not routine" : "Inflamed: pus or a tense painful cyst is drained. Antibiotics are not routine") + (g("imm") ? ", but weak immunity is a reason to give them." : "."));
          if (!any) L.push("Nothing is ticked, so this tool cannot say that it is harmless. Examine the lump and tick what fits. Leave it alone only if it looks typical, is quiet and does not trouble the patient.");
          else if (!hold && !g("red") && !g("sys")) L.push(g("both") ? "Quiet cyst that troubles the patient: remove the whole wall and send it for histology." : "If it has a typical look and no trouble, it can be left alone. Return if it grows, hurts or changes.");
          if (!n(w)) L.push("Enter weight for the lidocaine ceiling.");
          else {
            const p = Math.min(3 * w, 200), q = Math.min(7 * w, 500), f1 = x => String(Math.floor(x * 10) / 10);
            L.push(`<b>Plain lidocaine, most in one session: ${r0(Math.floor(p))} mg</b> = ${f1(p / 10)} mL of 1% or ${f1(p / 20)} mL of 2% (3 mg/kg, never above 200 mg).`);
            if (n(a) && !child) L.push(`With adrenaline, adult: ${r0(Math.floor(q))} mg = ${f1(q / 20)} mL of 2% (7 mg/kg, never above 500 mg). Go lower in old age, heart or liver disease.`);
            else L.push("With adrenaline: the label gives no separate figure for children. Stay within the plain figure above.");
            L.push("Count every millilitre, including cartridges and earlier doses. Draw back before each injection." + (hold ? " This ceiling is not permission to cut: read the first lines." : ""));
          }
          return L;
        });
    }
  });
})();
