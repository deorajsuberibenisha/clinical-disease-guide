/* Calculators for batch N-153 (22 Dec 2026, session fac334e4): palsed, spikes, acpcheck, cascreen, exrx.
   Sources as named on each page: EAPC e-book medication table (midazolam light 2.5 mg SC / 1.25 mg IV, deep 5–10 mg SC / 2.5–5 mg IV;
   half-bolus repeat after 20 min SC or 5 min IV; maintenance 1 mg/h; frail/kidney: half dose, 6–8 h before increases; > 10 mg/h consider
   another agent); Baile 2000 SPIKES; Rietjens 2017 / Sudore 2017 ACP; Bhutan Health Flagship (H. pylori 18–75; endoscopy 40–75 with risk
   factors; HPV 30–69, LBC 25–29; breast exam/mammography — reported ≥ 40); WHO 2020 physical activity (150–300 min moderate, strength
   ≥ 2 days, older adults balance ≥ 3 days, children 60 min/day). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    palsed(el, U) {
      el.innerHTML = `<h4>Midazolam for palliative sedation</h4>
<div class="grid">${sel("depth", "Depth aimed for", [["light", "Light (rousable)"], ["deep", "Deep"]])}${sel("route", "Route", [["sc", "Subcutaneous"], ["iv", "Intravenous"]])}${num("cur", "Current infusion (mg/h), if running", "e.g. 4")}</div>
<div class="checks">${chk("frail", "Elderly, frail or kidney failure")}${chk("bzd", "Already on benzodiazepines/opioids at high dose")}${chk("bleed", "Shock or massive haemorrhage")}${chk("refr", "Refractory symptom confirmed, family informed")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, v = k => U.$(`[data-k=${k}]`, el).value, L = [];
        let route = v("route"); const deep = v("depth") === "deep", c = v("cur"), cur = c === "" ? null : +c;
        if (!g("refr")) L.push("First confirm: the patient is dying, the symptom is refractory, reversible causes treated, and the plan agreed with the family (specialist advice where possible).");
        if (g("bleed") && route === "sc") { route = "iv"; L.push("<b>Shock/haemorrhage: avoid SC</b> (poor absorption) — use IV (or IM)."); }
        let bolus = route === "sc" ? (deep ? "5–10 mg" : "2.5 mg") : (deep ? "2.5–5 mg" : "1.25 mg");
        if (g("frail")) bolus = route === "sc" ? (deep ? "2.5–5 mg" : "1.25 mg") : (deep ? "1.25–2.5 mg" : "0.5–1 mg");
        L.push(`Initial bolus: <b>${bolus} ${route.toUpperCase()}</b>${g("frail") ? " (halved for frailty/kidney failure)" : ""}; repeat half the bolus after ${route === "sc" ? "20 min" : "5 min"} if needed (2–3 extra boluses in the first hours are common).`);
        L.push(`Maintenance: start <b>${g("frail") ? "0.5" : "1"} mg/h</b> continuous infusion; titrate to comfort${g("frail") ? ", waiting 6–8 h before increases" : ""}.`);
        if (g("bzd")) L.push("Tolerance likely with prior benzodiazepines — higher doses may be needed; titrate by response.");
        if (cur !== null && cur > 10) L.push("<b>Above 10 mg/h</b>: consider adding or switching agent (e.g. levomepromazine/chlorpromazine or phenobarbital) with specialist advice.");
        L.push("Continue opioids for pain/breathlessness. Monitor comfort and RASS regularly; mouth care; support the family.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    spikes(el, U) {
      const S = [["sset", "Setting: private room, seated, chosen people present, phone silenced", "‘Is it all right if we sit down? Who would you like with you?’"],
        ["sper", "Perception: asked what they already know", "‘What have you been told about the tests so far?’"],
        ["sinv", "Invitation: asked how much they want to know", "‘How much detail would you like me to give?’"],
        ["skno", "Knowledge: warning shot, plain words, small chunks", "‘I'm afraid I have some bad news…’"],
        ["semo", "Emotions: noticed, named and responded to emotion", "‘I can see this is a shock.’ (then pause)"],
        ["sstr", "Strategy and summary: plan, next meeting, written notes", "‘Let me summarise what we've said and what happens next.’"]];
      el.innerHTML = `<h4>SPIKES checklist</h4>
<div class="checks">${S.map(([k, t]) => chk(k, t)).join("")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, miss = S.filter(([k]) => !g(k)), L = [];
        L.push(`Steps done: <b>${S.length - miss.length} of ${S.length}</b>.`);
        if (miss.length) { L.push("Next / missing:"); miss.forEach(([, t, p]) => L.push(`${t.split(":")[0]} — e.g. ${p}`)); }
        else L.push("All steps covered. Document what was said, who was present, and the follow-up plan.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    acpcheck(el, U) {
      const I = [["und", "Patient's understanding of illness explored"], ["val", "Values, hopes, fears — what matters most"], ["rep", "Representative (who decides if patient cannot) named"], ["cpr", "Resuscitation (CPR) decision discussed"], ["esc", "Ceiling of care (ICU, ventilation, dialysis, tube feeding)"], ["place", "Preferred place of care/death"], ["spir", "Religious/spiritual wishes"], ["rec", "Recorded in notes and copy given"], ["share", "Shared with family and next care team"]];
      el.innerHTML = `<h4>Advance care planning checklist</h4>
<div class="grid">${sel("cap", "Does the patient have capacity?", [["yes", "Yes"], ["no", "No"], ["unsure", "Unsure"]])}</div>
<div class="checks">${I.map(([k, t]) => chk(k, t)).join("")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, cap = U.$("[data-k=cap]", el).value, miss = I.filter(([k]) => !g(k)), L = [];
        if (cap === "no") L.push("No capacity: decide with the named representative/family in the patient's best interests, using any earlier wishes.");
        if (cap === "unsure") L.push("Assess capacity: can the patient understand, retain, weigh and communicate the decision?");
        L.push(`Covered <b>${I.length - miss.length} of ${I.length}</b>.`);
        if (miss.length) L.push("Still to cover: " + miss.map(([, t]) => t).join("; ") + ".");
        else L.push("Complete. Review when health changes or after any admission.");
        if (!g("val") && g("cpr")) L.push("Tip: discuss goals and values before specific treatments like CPR.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    cascreen(el, U) {
      el.innerHTML = `<h4>Which cancer screening is due?</h4>
<div class="grid">${num("age", "Age (years)", "e.g. 45")}${sel("sex", "Sex", [["f", "Female"], ["m", "Male"]])}</div>
<div class="checks">${chk("gfh", "Family history of stomach cancer")}${chk("hp", "Previous H. pylori or atrophic gastritis")}${chk("smk", "Smoker or heavy alcohol/salted food intake")}${chk("hiv", "HIV positive")}${chk("sym", "Has symptoms (dyspepsia with alarm signs, bleeding, lump)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, a = U.$("[data-k=age]", el).value, sex = U.$("[data-k=sex]", el).value, L = [];
        if (a === "") { out.innerHTML = "Enter age."; return; }
        const age = +a;
        if (g("sym")) L.push("<b>Symptoms present — this is not screening.</b> Investigate directly (urgent endoscopy, colposcopy or breast imaging as appropriate).");
        if (age >= 18 && age <= 75) L.push("<b>Stomach</b>: H. pylori stool antigen or urea breath test; treat if positive (14-day triple therapy) and confirm eradication after 3 months.");
        if (age >= 40 && age <= 75 && (g("gfh") || g("hp") || g("smk"))) L.push("<b>Stomach</b>: risk factors at 40–75 — <b>endoscopy with biopsy</b>.");
        if (sex === "f") {
          if (age >= 30 && age <= 69) L.push(`<b>Cervix</b>: HPV DNA test (self- or clinician-collected) with LBC triage if positive${g("hiv") ? "; HIV-positive — more frequent screening" : ""}.`);
          else if (age >= 25 && age < 30) L.push("<b>Cervix</b>: liquid-based cytology (LBC).");
          if (age >= 40) L.push("<b>Breast</b>: clinical breast examination; mammography per current programme (reported every 2 years over 40).");
        }
        if (age < 18) L.push("Under 18: no adult cancer screening; check HPV vaccination (girls and boys).");
        if (L.length === 0) L.push("No national screening test due at this age/sex; advise symptom awareness.");
        L.push("Check current MoH intervals — the 2020–2023 flagship has moved to routine services.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    exrx(el, U) {
      el.innerHTML = `<h4>Physical activity prescription</h4>
<div class="grid">${num("age", "Age (years)", "e.g. 50")}${num("min", "Current moderate activity (min/week)", "e.g. 30")}</div>
<div class="checks">${chk("chest", "Chest pain, fainting or breathlessness on exertion")}${chk("preg", "Pregnant or postpartum")}${chk("falls", "Falls or poor balance")}${chk("dm", "Diabetes on insulin or sulfonylurea")}${chk("joint", "Painful knees/hips (osteoarthritis)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, a = U.$("[data-k=age]", el).value, m = U.$("[data-k=min]", el).value, L = [];
        if (a === "") { out.innerHTML = "Enter age."; return; }
        const age = +a, min = m === "" ? 0 : +m;
        if (g("chest")) { L.push("<b>Exertional symptoms — cardiac assessment before increasing activity.</b> Light walking only meanwhile."); }
        if (age < 18) { L.push("Target: <b>average 60 min/day</b> moderate-to-vigorous activity; vigorous and muscle/bone-strengthening activity ≥ 3 days a week; limit screen time."); out.innerHTML = ul(L); return; }
        L.push("Target: <b>150–300 min/week moderate</b> (or 75–150 min vigorous) + <b>muscle strengthening ≥ 2 days</b>.");
        if (age >= 65 || g("falls")) L.push("Add <b>balance and strength training ≥ 3 days a week</b> to prevent falls.");
        if (g("preg")) L.push("Pregnancy/postpartum: at least 150 min moderate activity weekly if no obstetric contraindication.");
        if (!g("chest")) {
          if (min >= 150) L.push(`Already ${min} min/week — meets the minimum; more (up to 300+) gives extra benefit.`);
          else {
            const step = Math.min(150, Math.max(min + 30, 60));
            L.push(`Now ${min} min/week. Next 2–4 weeks: aim for <b>${step} min/week</b> (e.g. ${Math.round(step / 5)} min on 5 days), then increase by about 30 min/week until 150.`);
          }
        }
        if (g("dm")) L.push("Diabetes on insulin/sulfonylurea: check glucose before/after, carry sugar, discuss dose adjustment.");
        if (g("joint")) L.push("Osteoarthritis: low-impact walking, cycling, strengthening of thigh muscles.");
        L.push("Use the talk test: moderate = can talk but not sing. Sit less; any activity counts.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
