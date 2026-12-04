/* New-disease batch N-20 calculators (4 Dec 2026, session local_93502731). File: js/calcs-n20.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  /* aspleniavax: CDC adult notes 2025 (Hib ≥14 d before elective splenectomy; MenACWY 2 doses ≥8 wk, booster 5-yearly; MenB 0,1–2,6 m;
     PCV20/21 or PCV15→PPSV23 ≥8 wk), AAP 2026 child notes, Merck Dec 2024 (prophylaxis, fever = emergency); Bhutan NEML: PCV13 only */
  aspleniavax(el, U) {
    el.innerHTML = `<h4>Asplenia: vaccine and prophylaxis plan</h4><div class="row">${sel("age", "Age", [["c", "Child under 5 years"], ["k", "Child 5–18 years"], ["a", "Adult"]])}${sel("sit", "Situation", [["el", "Elective splenectomy planned"], ["em", "Emergency splenectomy done"], ["fn", "Functional asplenia (e.g. sickle cell) or old splenectomy"]])}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el).value, age = g("age"), sit = g("sit"), out = U.$(".out", el);
      const when = sit === "el" ? "<b>Give at least 14 days before surgery</b> (CDC)." : sit === "em" ? "<b>Give after surgery, before discharge</b> (timing after emergency splenectomy: expert guidance)." : "<b>Give now</b> — it is never too late.";
      const pn = age === "a" ? "PCV20 or PCV21 once; or PCV15 then PPSV23 ≥8 weeks later. Bhutan NEML has PCV13 only: give PCV13, add PPSV23 ≥8 weeks later if obtainable" : "Complete the age-appropriate PCV series (Bhutan: PCV13), then PPSV23 per the child schedule";
      const hib = age === "c" ? "Hib: 12–59 months — 2 doses 8 weeks apart if unvaccinated or only 1 dose before 12 months; 1 dose if 2+ before 12 months" : "Hib: 1 dose if never vaccinated against Hib";
      out.innerHTML = `<p>${when}</p><ul><li>Pneumococcal: ${pn}.</li><li>${hib}.</li><li>MenACWY: ${age === "a" ? "2 doses ≥8 weeks apart" : "age-based series"}; booster every 5 years while at risk (not on NEML — request via VPDP).</li><li>MenB: ${age === "c" ? "per child schedule" : "3 doses (0, 1–2, 6 months), same brand; booster at 1 year, then every 2–3 years"} (not on NEML).</li><li>Influenza every year.</li></ul><p>Antibiotic: daily penicillin or amoxicillin is often given${age !== "a" ? " — especially in children" : ""}; duration unclear (Merck). Give a standby course and a "no spleen — fever is an emergency" card.</p>`;
    };
    el.addEventListener("change", go); go();
  }
  ,
  /* blurtriage: Merck Overview of Refractive Error (Jan 2026) types and presbyopia age; pinhole and red flags = standard practice (expert) */
  blurtriage(el, U) {
    el.innerHTML = `<h4>Blurred vision: refractive or not?</h4><div class="row">${sel("on", "Onset", [["g", "Gradual"], ["s", "Sudden (hours–days)"]])}${sel("rf", "Pain, red eye, flashes/floaters, curtain, or white pupil in a child?", [["n", "No"], ["y", "Yes"]])}${sel("ph", "Acuity with pinhole", [["b", "Improves"], ["n", "Does not improve"], ["x", "Not tested"]])}${sel("dn", "Main blur", [["d", "Distance"], ["n", "Near only"], ["a", "Both"]])}${sel("ag", "Age", [["c", "Child"], ["y", "Adult under 40"], ["o", "40 or older"]])}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el).value, out = U.$(".out", el);
      let h;
      if (g("rf") === "y" || g("on") === "s") h = "<b>Urgent eye referral</b> — red flags or sudden loss are not refractive error.";
      else if (g("ph") === "x") h = "Test visual acuity in each eye, then through a pinhole.";
      else if (g("ph") === "n") h = "<b>Not explained by refraction</b> — refer for full eye examination (cataract, retina, optic nerve).";
      else if (g("dn") === "n" && g("ag") === "o") h = "<b>Likely presbyopia</b>: plus lens for near (reading glasses, bifocal or varifocal); refer for refraction and a routine eye check.";
      else if (g("dn") === "d") h = "<b>Likely myopia</b> (minus lens) — refer for refraction.";
      else h = "<b>Likely hyperopia or astigmatism</b> — refer for refraction.";
      if (g("ag") === "c" && g("rf") !== "y" && g("on") !== "s") h += "<br>Child: refer for cycloplegic refraction by the eye team; uncorrected or unequal error can cause amblyopia.";
      out.innerHTML = `<p>${h}</p>`;
    };
    el.addEventListener("change", go); go();
  }
  ,
  /* htretina: Merck Hypertensive Retinopathy (Jun 2026) signs → meaning; grade names expert */
  htretina(el, U) {
    el.innerHTML = `<h4>Fundus in hypertension: what does it mean?</h4><div class="row">${chk("nar", "Arteriolar narrowing / AV nicking / copper or silver wiring")}${chk("hae", "Flame haemorrhages, cotton-wool spots or hard exudates")}${chk("disc", "Optic disc swelling (blurred, raised margins)")}${chk("vis", "Reduced vision")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const c = k => U.$(`[data-k=${k}]`, el).checked, out = U.$(".out", el);
      let h;
      if (c("disc")) h = "<b>Malignant hypertension / hypertensive crisis</b>: admit; controlled BP lowering per the emergency protocol; check creatinine, urine, ECG, neurology.";
      else if (c("hae")) h = "<b>Severe (moderate-grade) retinopathy</b>: tighten BP control promptly; look for kidney, heart and brain damage; check glucose (diabetic retinopathy can coexist).";
      else if (c("nar")) h = "<b>Chronic (mild-grade) changes</b>: long-standing hypertension — control BP, stop smoking, treat cardiovascular risk.";
      else h = "No hypertensive changes ticked — keep checking at review.";
      if (c("vis")) h += "<br><b>Vision reduced</b>: refer to the eye team (macular oedema, vein or artery occlusion; laser or intravitreal treatment may help).";
      out.innerHTML = `<p>${h}</p>`;
    };
    el.addEventListener("change", go); go();
  }
  ,
  /* snorecheck: Merck OSA in Children (Sept 2026) symptoms, risk groups, watchful waiting, adenotonsillectomy; Merck Adenoid Hypertrophy (Jun 2026) */
  snorecheck(el, U) {
    el.innerHTML = `<h4>Snoring child: probable OSA?</h4><div class="row">${chk("sn", "Snores 3 or more nights a week")}${chk("ap", "Observed pauses, gasping or laboured breathing in sleep")}${chk("day", "Behaviour, attention or learning problems, or morning headache")}${chk("gr", "Poor growth")}${chk("hi", "Down syndrome, neuromuscular or craniofacial condition, or obesity")}${chk("ear", "Recurrent ear infections or glue ear / hearing loss")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const c = k => U.$(`[data-k=${k}]`, el).checked, out = U.$(".out", el);
      let h;
      if (c("hi") && (c("sn") || c("ap"))) h = "<b>High-risk child with OSA symptoms</b>: refer to ENT/paediatrics with sleep study if possible; complex cases need a specialist experienced in child OSA.";
      else if (c("ap") || (c("sn") && (c("day") || c("gr")))) h = "<b>Probable OSA</b>: treat the nose (saline, intranasal steroid if allergic), refer to ENT — adenotonsillectomy is usually effective.";
      else if (c("sn")) h = "<b>Snoring without other features</b>: treat nasal obstruction, ask again at each visit; watchful waiting is reasonable.";
      else h = "No OSA features ticked.";
      if (c("ear")) h += "<br>Ear problems: hearing test; adenoidectomy may help recurrent otitis media or effusion.";
      out.innerHTML = `<p>${h}</p><p><small>Avoid sedatives and opioids in a child with suspected OSA.</small></p>`;
    };
    el.addEventListener("change", go); go();
  }
  ,
  /* txcheck: Merck Kidney Transplantation (Sept 2026) rejection features, CNI toxicity, CMV/BK, timing; interactions expert */
  txcheck(el, U) {
    el.innerHTML = `<h4>Transplant patient: how urgent?</h4><div class="row">${sel("t", "Time since transplant", [["w", "Under 3 months"], ["y", "3–12 months"], ["l", "Over 1 year"]])}${chk("fev", "Fever")}${chk("cr", "Creatinine rising (≥ about 20–25% from baseline)")}${chk("gr", "Graft pain or swelling, or less urine")}${chk("bp", "New hypertension or weight gain")}${chk("dr", "New drug started (antibiotic, antifungal, TB drug, herbal)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const c = k => U.$(`[data-k=${k}]`, el).checked, out = U.$(".out", el), t = U.$(`[data-k=t]`, el).value;
      const n = ["fev", "cr", "gr", "bp"].filter(c).length; let h;
      if (c("gr") || (c("fev") && c("cr")) || n >= 3) h = "<b>Same-day: possible acute rejection or serious infection.</b> Cultures, creatinine, urine, trough level, graft ultrasound; phone the transplant centre now.";
      else if (c("cr")) h = "<b>Creatinine rising</b>: check trough level (toxicity), hydration, urine, ultrasound; contact the centre within 24 h — rejection is often silent.";
      else if (c("fev")) h = "<b>Fever</b>: infection screen; immunosuppression hides signs" + (t !== "l" ? " — CMV is common in the first year" : "") + ".";
      else h = "No red flags ticked — routine review: BP, glucose, levels, skin.";
      if (c("dr")) h += "<br><b>New drug</b>: check interactions — azoles/macrolides can raise and rifampicin lower tacrolimus/ciclosporin; recheck the trough level.";
      if (t === "w") h += "<br>Under 3 months: also consider surgical problems (bleeding, thrombosis, ureteric leak or obstruction).";
      out.innerHTML = `<p>${h}</p>`;
    };
    el.addEventListener("change", go); go();
  }

  });
})();
