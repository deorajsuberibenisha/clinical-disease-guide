/* N-348 calculators: istcalc, tapercalc, smartphonecalc, papdcalc, studentcalc. Sources on each page (MSD/HRS IST, CDC 2022 opioid guideline, PSU meta-analysis, paternal depression meta-analyses, WHO WMH-ICS). */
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
    istcalc(el, U) {
      build(el, U, "IST criteria tool", [["rest", "Resting heart rate (bpm)", "e.g. 105"], ["mean", "24-hour Holter mean (bpm)", "e.g. 95"]], [["sinus", "Normal sinus P waves"], ["symp", "Distressing symptoms"], ["tsh", "TSH, FBC normal"], ["orth", "Rise > 30 bpm on standing (no hypotension)"], ["stim", "Caffeine/stimulant/drug use"], ["preg", "Pregnant"]], (v, g) => {
        const r = v("rest"), m = v("mean"), L = [];
        if (!n(r) || r < 30 || r > 250 || !n(m) || m < 30 || m > 250) return null;
        if (!g("sinus")) { L.push("P waves not clearly sinus: consider atrial tachycardia — cardiology."); return L; }
        if (!g("tsh")) L.push("Check TSH and FBC first (thyrotoxicosis, anaemia).");
        if (g("orth")) L.push("Orthostatic rise > 30: consider POTS.");
        if (g("stim")) L.push("Remove caffeine/stimulants and reassess.");
        const meets = r > 100 && m > 90 && g("symp");
        L.push(meets ? "Meets IST criteria (rest " + r + ", mean " + m + ") if secondary causes excluded." : "Does not meet IST criteria (needs rest > 100, mean > 90, symptoms).");
        if (meets) L.push("Lifestyle, exercise; " + (g("preg") ? "beta-blocker if needed (avoid ivabradine in pregnancy)." : "beta-blocker or ivabradine if symptoms persist."));
        return L;
      });
    },
    tapercalc(el, U) {
      build(el, U, "Opioid taper planner", [["mme", "Current daily dose (morphine mg equivalents)", "e.g. 90"], ["months", "Months on opioids", "e.g. 24"]], [["oud", "Meets opioid use disorder criteria"], ["od", "Recent overdose / serious harm"], ["suic", "Suicidal thoughts"], ["preg", "Pregnant"]], (v, g) => {
        const d = v("mme"), mo = v("months"), L = [];
        if (!n(d) || d <= 0 || d > 2000 || !n(mo) || mo < 0 || mo > 600) return null;
        if (g("suic")) L.push("Suicidal thoughts: pause taper; urgent mental health assessment.");
        if (g("preg")) { L.push("Pregnant: do not taper without specialist (withdrawal harms fetus); consider MOUD."); return L; }
        if (g("oud")) L.push("OUD: offer buprenorphine or methadone rather than taper alone.");
        const pct = mo >= 12 ? 10 : 25, unit = mo >= 12 ? "month" : "week";
        const step = Math.max(1, Math.round(d * pct / 100));
        L.push((g("od") ? "Serious harm: faster taper may be needed (specialist). " : "") + "Suggested start: reduce ~" + pct + "% (" + step + " MME) per " + unit + "; next dose ~" + Math.max(0, d - step) + " MME.");
        L.push("Review at least monthly; slow or pause for withdrawal; maximise non-opioid care; offer naloxone.");
        return L;
      });
    },
    smartphonecalc(el, U) {
      build(el, U, "Smartphone use tool", [["sas", "SAS-SV score (10–60)", "e.g. 33"], ["hours", "Daily recreational phone hours", "e.g. 5"]], [["sleep", "Uses phone after lights out"], ["mood", "Low mood/anxiety"], ["bully", "Cyberbullying"], ["school", "Falling grades / missing school"], ["harm", "Self-harm thoughts"]], (v, g) => {
        const s = v("sas"), h = v("hours"), L = [];
        if (!n(s) || s < 10 || s > 60 || !n(h) || h < 0 || h > 24) return null;
        if (g("harm")) L.push("Self-harm thoughts: urgent risk assessment.");
        if (g("bully")) L.push("Cyberbullying: safeguarding, school liaison.");
        L.push("SAS-SV " + s + ": " + (s >= 31 ? "high risk of problematic use (cut-off ~31 boys / ~33 girls)." : "below usual risk cut-offs."));
        if (g("mood")) L.push("Screen and treat depression/anxiety.");
        if (g("sleep")) L.push("Phone out of bedroom overnight; consistent sleep times.");
        if (h >= 4 || g("school")) L.push("Family media plan: notification limits, app timers, replacement activities; CBT strategies.");
        return L;
      });
    },
    papdcalc(el, U) {
      build(el, U, "Paternal depression tool", [["epds", "Father's EPDS score (0–30)", "e.g. 11"]], [["q10", "EPDS item 10 (self-harm) positive"], ["mat", "Partner/mother depressed"], ["alc", "Increased drinking"], ["unemp", "Unemployed / financial stress"], ["viol", "Anger or violence at home"]], (v, g) => {
        const e = v("epds"), L = [];
        if (!n(e) || e < 0 || e > 30) return null;
        if (g("q10")) L.push("Self-harm item positive: same-day risk assessment.");
        if (g("viol")) L.push("Violence: safety of partner and infant — safeguarding.");
        L.push("EPDS " + e + ": " + (e >= 13 ? "probable depression — assess; CBT ± SSRI." : e >= 10 ? "possible depression in men — assess further (PHQ-9)." : "below threshold — support and recheck."));
        const risks = [g("mat") ? "maternal depression" : "", g("unemp") ? "financial stress" : "", g("alc") ? "alcohol" : ""].filter(Boolean);
        if (risks.length) L.push("Address: " + risks.join(", ") + ".");
        if (g("mat")) L.push("Both parents affected: joint family plan.");
        return L;
      });
    },
    studentcalc(el, U) {
      build(el, U, "Student wellbeing tool", [["phq", "PHQ-9 (0–27)", "e.g. 12"], ["gad", "GAD-7 (0–21)", "e.g. 9"], ["audit", "AUDIT-C (0–12)", "e.g. 3"]], [["suic", "Suicidal thoughts"], ["plan", "Suicide plan or intent"], ["mania", "Elevated mood, little sleep, psychotic symptoms"], ["exam", "Exams within 4 weeks"]], (v, g) => {
        const p = v("phq"), a = v("gad"), u = v("audit"), L = [];
        if (!n(p) || p < 0 || p > 27 || !n(a) || a < 0 || a > 21 || !n(u) || u < 0 || u > 12) return null;
        if (g("plan")) { L.push("Plan/intent: emergency assessment now."); return L; }
        if (g("mania")) L.push("Possible mania/psychosis: urgent psychiatry.");
        if (g("suic")) L.push("Suicidal thoughts: risk assessment and safety plan.");
        const top = Math.max(p >= 20 ? 3 : p >= 15 ? 2 : p >= 10 ? 1 : 0, a >= 15 ? 2 : a >= 10 ? 1 : 0);
        L.push("PHQ-9 " + p + ", GAD-7 " + a + ": " + ["low — self-help, sleep, activity.", "moderate — counselling/digital CBT.", "moderately severe — psychological therapy ± SSRI.", "severe — therapy + SSRI, close review."][top]);
        if (u >= 4) L.push("AUDIT-C " + u + ": brief alcohol intervention.");
        if (g("exam") && top >= 1) L.push("Arrange academic accommodations.");
        return L;
      });
    }
  });
})();
