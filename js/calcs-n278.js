/* N-278 calculators: pregsymcalc, pregexcalc, amacalc, adolpregcalc, ppcontracalc. Sources on each page (NICE NG201, ACOG CO 804, 35/39 trial/RCOG SIP 34, WHO adolescent pregnancy, WHO MEC 2015/UKMEC). */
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
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
    pregsymcalc(el, U) {
      build(el, U, "Pregnancy symptom triage", [["ga", "Gestational age (weeks)", "e.g. 24"]], [["nausea", "Nausea/vomiting (keeping fluids down)"], ["heart", "Heartburn"], ["const", "Constipation/haemorrhoids"], ["cramp", "Leg cramps"], ["back", "Back/pelvic pain"], ["veins", "Varicose veins"], ["ctsx", "Hand tingling at night (carpal tunnel)"], ["nose", "Blocked nose/nosebleeds"], ["rfhead", "RED: severe headache, visual disturbance or epigastric pain"], ["rfitch", "RED: itch of palms/soles without rash"], ["rfleg", "RED: one swollen painful calf or chest pain/breathlessness"], ["rfvom", "RED: cannot keep fluids down / weight loss"], ["rfbleed", "RED: bleeding, abdominal pain, fluid leak or reduced movements"], ["rffever", "RED: fever, dysuria or loin pain"]], (v, g) => {
        const ga = v("ga"), L = [];
        if (!n(ga) || ga < 4 || ga > 42) return null;
        const red = [];
        if (g("rfhead")) red.push(ga >= 20 ? "pre-eclampsia/HELLP — BP, urine protein, bloods today" : "headache work-up (BP, neuro exam)");
        if (g("rfitch")) red.push("obstetric cholestasis — bile acids, LFTs");
        if (g("rfleg")) red.push("VTE/PE — urgent Doppler/CTPA assessment, consider LMWH");
        if (g("rfvom")) red.push("hyperemesis — ketones, U&E, IV fluids, antiemetics");
        if (g("rfbleed")) red.push("same-day obstetric assessment (abruption, praevia, PPROM, ectopic if early, fetal wellbeing)");
        if (g("rffever")) red.push("UTI/pyelonephritis or other infection — urine culture, assess sepsis");
        if (red.length) L.push("RED FLAGS — urgent review: " + red.join("; ") + ".");
        if (g("nausea")) L.push("Nausea: small frequent dry meals, ginger; if needed pyridoxine/doxylamine, cyclizine or promethazine; 2nd line metoclopramide/ondansetron.");
        if (g("heart")) L.push("Heartburn: small meals, avoid late eating, raise bed head; antacid/alginate; then H2 blocker or omeprazole." + (ga >= 20 ? " Epigastric pain ≠ heartburn — check BP." : ""));
        if (g("const")) L.push("Constipation/haemorrhoids: fluids, fibre, ispaghula, lactulose; review iron.");
        if (g("cramp")) L.push("Cramps: calf stretching, activity.");
        if (g("back")) L.push("Back/pelvic pain: posture, physiotherapy, support belt, paracetamol.");
        if (g("veins")) L.push("Varicose veins: compression stockings, leg elevation; watch for DVT.");
        if (g("ctsx")) L.push("Carpal tunnel: night wrist splints; usually resolves after birth.");
        if (g("nose")) L.push("Rhinitis: saline; avoid decongestants.");
        if (!L.length) L.push("No symptoms ticked — tick symptoms for advice.");
        return L;
      });
    },
    pregexcalc(el, U) {
      build(el, U, "Exercise in pregnancy clearance", [["ga", "Gestational age (weeks)", "e.g. 20"], ["mins", "Current moderate activity (min/week)", "e.g. 60"]], [["abs1", "Bleeding in 2nd/3rd trimester or placenta praevia after 26 wk"], ["abs2", "Preterm labour, ruptured membranes, cervical insufficiency/cerclage"], ["abs3", "Pre-eclampsia or gestational hypertension"], ["abs4", "Significant heart or restrictive lung disease, severe anaemia"], ["rel", "Relative: mild anaemia, poorly controlled diabetes/thyroid/epilepsy/BP, FGR, extreme BMI, heavy smoking"], ["prev", "Regular vigorous exerciser before pregnancy"], ["gdm", "Gestational diabetes"]], (v, g) => {
        const ga = v("ga"), m = v("mins"), L = [];
        if (!n(ga) || ga < 0 || ga > 42 || !n(m) || m < 0 || m > 2000) return null;
        if (g("abs1") || g("abs2") || g("abs3") || g("abs4")) { L.push("ABSOLUTE contraindication present: avoid structured aerobic exercise; light daily activities only; obstetric guidance."); return L; }
        if (g("rel")) L.push("Relative contraindication: individualised plan with clinician; start low, progress slowly.");
        L.push(m >= 150 ? "Meeting ≥ 150 min/week moderate activity — continue." : "Aim for ≥ 150 min/week moderate activity (currently " + m + ") — build up gradually (e.g. 30 min × 5 days).");
        if (g("prev")) L.push("Previously vigorous: may continue with modification, monitor wellbeing and fetal growth.");
        if (g("gdm")) L.push("GDM: walking 10–15 min after meals improves glucose.");
        L.push("Include strength work and daily pelvic floor training; use the talk test.");
        L.push("Avoid contact/fall-risk sports, scuba diving, overheating" + (ga >= 20 ? ", prolonged lying flat on the back" : "") + ".");
        L.push("STOP and seek care: bleeding, painful contractions, fluid leak, dizziness, chest pain, headache, calf swelling, reduced fetal movements.");
        return L;
      });
    },
    amacalc(el, U) {
      build(el, U, "Maternal age risk checklist", [["age", "Maternal age at delivery (years)", "e.g. 41"], ["bmi", "BMI (kg/m²)", "e.g. 27"]], [["nulli", "First pregnancy"], ["ivf", "IVF / egg donation"], ["twins", "Multiple pregnancy"], ["htn", "Chronic hypertension / kidney disease / diabetes / autoimmune"], ["fh", "Family history of pre-eclampsia"]], (v, g) => {
        const a = v("age"), b = v("bmi"), L = [];
        if (!n(a) || a < 12 || a > 60 || !n(b) || b < 12 || b > 80) return null;
        if (a < 35) { L.push("Age " + a + ": not advanced maternal age — standard care."); }
        else L.push("Age " + a + ": higher risk of miscarriage, aneuploidy (term T21 ≈ 1 in " + (a >= 45 ? 30 : a >= 40 ? 100 : 350) + "), GDM, pre-eclampsia, praevia, caesarean, stillbirth.");
        let mod = (a >= 40 ? 1 : 0) + (g("nulli") ? 1 : 0) + (b >= 35 ? 1 : 0) + (g("twins") ? 1 : 0) + (g("fh") ? 1 : 0);
        const high = g("htn");
        if (high || mod >= 2) L.push("Pre-eclampsia risk: aspirin 75–150 mg nightly from 12 weeks to birth (NICE: 1 high or ≥ 2 moderate factors; moderate count " + mod + ").");
        else if (mod === 1) L.push("One moderate pre-eclampsia factor: aspirin if any further factor; BP surveillance.");
        if (g("ivf")) L.push("IVF/egg donation: higher pre-eclampsia and FGR risk; early dating, consider aspirin.");
        if (a >= 35) { L.push("Offer prenatal screening/diagnostic options (as for all women); early OGTT if extra risk; VTE risk assessment (age > 35 is a risk factor)."); }
        if (a >= 40) L.push("Age ≥ 40: consider third-trimester growth scans; offer induction at 39 weeks (35/39 trial).");
        if (a >= 45) L.push("Age ≥ 45: very high risk — consultant-led care.");
        return L;
      });
    },
    adolpregcalc(el, U) {
      build(el, U, "Adolescent pregnancy checklist", [["age", "Age (years)", "e.g. 16"], ["ga", "Gestational age at booking (weeks)", "e.g. 20"], ["hb", "Haemoglobin (g/dL)", "e.g. 10.2"]], [["abuse", "Concern of sexual abuse, coercion or exploitation"], ["ipv", "Intimate partner violence"], ["school", "Out of school"], ["mood", "Low mood/anxiety"], ["subst", "Substance use"], ["bp", "BP ≥ 140/90 or proteinuria"]], (v, g) => {
        const a = v("age"), ga = v("ga"), hb = v("hb"), L = [];
        if (!n(a) || a < 9 || a > 19 || !n(ga) || ga < 4 || ga > 42 || !n(hb) || hb < 3 || hb > 20) return null;
        if (a < 16 || g("abuse")) L.push("SAFEGUARDING: " + (a < 16 ? "age " + a + " — consider legal age of consent; " : "") + "assess for abuse/exploitation; child protection referral as required.");
        if (ga > 12) L.push("Late booking (" + ga + " wk): complete all booking tests now (Hb, HIV, syphilis, HBV, blood group, urine, scan).");
        if (hb < 11) L.push("Anaemia (Hb " + hb + "): iron–folic acid treatment, recheck in 2–4 weeks" + (hb < 7 ? "; severe — urgent referral." : "."));
        if (g("bp")) L.push("Hypertension/proteinuria: assess for pre-eclampsia urgently.");
        if (g("ipv")) L.push("IPV: safety planning, confidential support services.");
        if (g("mood") || g("subst")) L.push("Mental health/substance use: screen and refer; continuity of carer.");
        if (g("school")) L.push("Support return to education; social services.");
        L.push("Nutrition (calcium, protein–energy), tetanus, facility birth plan (obstructed labour risk), postpartum LARC (implant/IUD) to prevent rapid repeat pregnancy; confidential adolescent-friendly care.");
        return L;
      });
    },
    ppcontracalc(el, U) {
      build(el, U, "Postpartum contraception options", [["days", "Days since birth", "e.g. 2"]], [["bf", "Breastfeeding"], ["fullbf", "Fully breastfeeding day and night"], ["amen", "No periods since birth"], ["vte", "Extra VTE risk (caesarean, BMI ≥ 30, smoker, pre-eclampsia, immobility, thrombophilia)"], ["sepsis", "Puerperal sepsis"], ["vtehx", "Previous VTE / breast cancer / migraine with aura"]], (v, g) => {
        const d = v("days"), L = [];
        if (!n(d) || d < 0 || d > 1095) return null;
        if (g("fullbf") && g("amen") && d < 183) L.push("LAM criteria met (full BF + amenorrhoea + < 6 months): ~98% effective — plan next method before any criterion lapses.");
        else if (d >= 21) L.push("Contraception needed now (ovulation may return from day 21); exclude pregnancy if unprotected sex after day 21.");
        else L.push("Day " + d + ": start a method before day 21.");
        L.push("Implant, progestogen-only pill, DMPA: suitable now" + (g("bf") ? " (safe with breastfeeding)." : "."));
        if (g("sepsis")) L.push("IUD/IUS: NOT while puerperal sepsis — treat first.");
        else if (d <= 2) L.push("IUD/IUS: insert now (within 48 h) — higher expulsion; or wait until 4 weeks.");
        else if (d < 28) L.push("IUD/IUS: wait until 4 weeks postpartum.");
        else L.push("IUD/IUS: suitable now.");
        let chc;
        if (g("vtehx")) chc = "Combined methods: avoid (UKMEC 4 / contraindicated history).";
        else if (d < 21) chc = "Combined methods: NOT before day 21 (VTE risk, category 4).";
        else if (d < 42 && (g("vte") || g("bf"))) chc = "Combined methods: avoid until 6 weeks (" + (g("bf") ? "breastfeeding" : "extra VTE risk") + ").";
        else if (g("bf") && d < 183) chc = "Combined methods: UKMEC 2 from 6 weeks if breastfeeding (WHO prefers delay to 6 months) — progestogen-only preferred.";
        else chc = "Combined methods: acceptable if no other contraindications.";
        L.push(chc);
        L.push(d <= 7 ? "Sterilisation possible within 7 days (or at caesarean) — counsel regret; else after 6 weeks; vasectomy is simpler." : d < 42 ? "Sterilisation: wait until 6 weeks." : "Sterilisation/vasectomy if family complete.");
        L.push("Aim for ≥ 24 months before next pregnancy.");
        return L;
      });
    }
  });
})();
