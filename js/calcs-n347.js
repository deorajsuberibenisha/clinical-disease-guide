/* N-347 calculators: carercalc, selfneglcalc, descalc, lonelycalc, traffickcalc. Sources on each page (NICE NG150, self-neglect cohorts, digital eye strain reviews, WHO Commission on Social Connection 2025, AAFP/HEAR trafficking guidance). */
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
    carercalc(el, U) {
      build(el, U, "Carer strain tool (Zarit-4 screen)", [["z", "Zarit-4 total (0–16)", "e.g. 9"], ["hours", "Caring hours per week", "e.g. 40"]], [["mood", "Low mood / PHQ-2 positive"], ["sleep", "Poor sleep most nights"], ["young", "Carer under 18"], ["stop", "Says cannot continue caring"], ["harm", "Risk of harm to patient or carer"]], (v, g) => {
        const z = v("z"), h = v("hours"), L = [];
        if (!n(z) || z < 0 || z > 16 || !n(h) || h < 0 || h > 168) return null;
        if (g("harm")) L.push("Risk of harm: safeguarding referral now.");
        if (g("stop")) L.push("Carer breakdown imminent: urgent respite / social care.");
        const hi = z >= 8;
        L.push("Zarit-4 " + z + ": " + (hi ? "high burden — carer's assessment, respite, support group, care coordination." : "lower burden — information, skills training, review in 3–6 months."));
        if (h >= 50) L.push(h + " h/week caring: plan regular breaks and share tasks.");
        if (g("mood") || g("sleep")) L.push("Screen carer for depression/insomnia (PHQ-9) and treat.");
        if (g("young")) L.push("Young carer: school and child-protection/support services.");
        return L;
      });
    },
    selfneglcalc(el, U) {
      build(el, U, "Self-neglect risk tool", [["age", "Age (years)", "e.g. 78"]], [["hyg", "Poor hygiene / unsafe home"], ["nutr", "Malnourished / no food"], ["med", "Untreated serious illness or missed medicines"], ["cog", "Cognitive impairment suspected"], ["mood", "Depression suspected"], ["alc", "Alcohol/substance misuse"], ["cap", "Lacks capacity for the decision"], ["hazard", "Fire/structural hazard or infestation"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 16 || a > 120) return null;
        const risk = ["hyg", "nutr", "med", "hazard"].filter(k => g(k)).length;
        L.push(risk >= 2 ? "Serious self-neglect: multi-agency meeting; consider safeguarding." : risk === 1 ? "Moderate concern: key worker, harm-reduction plan." : "No major risk features ticked.");
        const causes = [g("cog") ? "dementia" : "", g("mood") ? "depression" : "", g("alc") ? "alcohol/substances" : ""].filter(Boolean);
        if (causes.length) L.push("Treat/assess contributors: " + causes.join(", ") + ".");
        if (g("hazard")) L.push("Hazard: urgent environmental/fire safety referral.");
        L.push(g("cap") ? "Lacks capacity: best-interests decision with family and team." : "Assess decision-specific capacity; respect informed choices while keeping contact.");
        return L;
      });
    },
    descalc(el, U) {
      build(el, U, "Digital eye strain tool", [["hours", "Screen hours per day", "e.g. 8"], ["age", "Age (years)", "e.g. 42"]], [["dry", "Dry/burning/gritty eyes"], ["blur", "Blur at near"], ["dip", "Double vision"], ["glasses", "Eye test in last 2 years"], ["red", "Red painful eye or sudden vision loss"], ["cl", "Contact lens wearer"]], (v, g) => {
        const h = v("hours"), a = v("age"), L = [];
        if (!n(h) || h < 0 || h > 24 || !n(a) || a < 3 || a > 110) return null;
        if (g("red")) { L.push("Red flag: urgent eye assessment (not digital eye strain)."); return L; }
        if (!g("glasses") || (g("blur") && a >= 40)) L.push("Eye test" + (a >= 40 ? " — consider presbyopia/computer glasses" : "") + ".");
        if (g("dry")) L.push("Blink fully, preservative-free lubricants" + (g("cl") ? "; reduce lens wear time" : "") + ".");
        if (g("dip")) L.push("Double vision: orthoptic/ophthalmology assessment (convergence).");
        L.push((h >= 4 ? h + " h/day: " : "") + "screen at arm's length, slightly below eye level, reduce glare; 20-20-20 breaks.");
        if (a < 18 && h >= 2) L.push("Child: limit recreational screens; outdoor time 2 h/day.");
        return L;
      });
    },
    lonelycalc(el, U) {
      build(el, U, "UCLA-3 loneliness tool", [["q1", "Lack companionship (1 hardly ever – 3 often)", "e.g. 2"], ["q2", "Feel left out (1–3)", "e.g. 2"], ["q3", "Feel isolated from others (1–3)", "e.g. 2"]], [["mood", "Low mood"], ["suic", "Thoughts of self-harm"], ["hear", "Hearing difficulty"], ["mob", "Mobility/transport problems"], ["bereav", "Recent bereavement"]], (v, g) => {
        const a = v("q1"), b = v("q2"), c = v("q3"), L = [];
        if (![a, b, c].every(x => n(x) && x >= 1 && x <= 3)) return null;
        const s = a + b + c;
        if (g("suic")) L.push("Self-harm thoughts: urgent risk assessment and safety plan.");
        L.push("UCLA-3 score " + s + "/9: " + (s >= 6 ? "lonely — social prescribing, groups, befriending." : "not lonely by this screen."));
        if (g("mood")) L.push("Screen for depression (PHQ-9).");
        if (g("hear")) L.push("Hearing test / hearing aids.");
        if (g("mob")) L.push("Mobility aids, transport, home visits.");
        if (g("bereav")) L.push("Bereavement support.");
        return L;
      });
    },
    traffickcalc(el, U) {
      build(el, U, "Trafficking indicators tool", [["age", "Patient age (years)", "e.g. 19"]], [["comp", "Companion controls talking/won't leave"], ["docs", "Someone else holds ID/money"], ["inj", "Unexplained or work-related injuries"], ["sti", "Repeated STIs/pregnancies"], ["live", "Lives/sleeps at workplace; debt to employer"], ["fear", "Fearful, scripted answers"], ["danger", "States immediate danger"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 110) return null;
        const k = ["comp", "docs", "inj", "sti", "live", "fear"].filter(x => g(x)).length;
        if (g("danger")) L.push("Immediate danger: emergency services/police now.");
        if (a < 18 && k > 0) L.push("Under 18 with indicators: safeguarding referral (mandatory).");
        L.push(k >= 2 ? k + " indicators: see alone with professional interpreter; gentle questions; offer help and referral if consents." : k === 1 ? "One indicator: stay alert; private consultation when possible." : "No indicators ticked.");
        if (k >= 1) L.push("Treat health needs (STI/HIV, pregnancy, injuries, mental health); document carefully.");
        return L;
      });
    }
  });
})();
