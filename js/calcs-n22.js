/* New-disease batch N-22 calculators (4 Dec 2026, scheduled run). File: js/calcs-n22.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  /* awarecheck: WHO AWaRe portal list (groups read 4 Dec 2026); WHO AWaRe classification 2023; Merck antibacterial overview (Sept 2026) */
  awarecheck(el, U) {
    const G = { amoxicillin: "Access", "amoxicillin–clavulanate": "Access", ampicillin: "Access", benzylpenicillin: "Access", cefalexin: "Access", cloxacillin: "Access", doxycycline: "Access", metronidazole: "Access", gentamicin: "Access", nitrofurantoin: "Access", "co-trimoxazole": "Access", clindamycin: "Access", ceftriaxone: "Watch", cefotaxime: "Watch", cefixime: "Watch", cefuroxime: "Watch", ciprofloxacin: "Watch", azithromycin: "Watch", clarithromycin: "Watch", "piperacillin–tazobactam": "Watch", meropenem: "Watch", vancomycin: "Watch", linezolid: "Reserve", colistin: "Reserve" };
    el.innerHTML = `<h4>Antibiotic stewardship check (WHO AWaRe)</h4><div class="row">${sel("ab", "Antibiotic", Object.keys(G).map(k => [k, k]))}${sel("ill", "Illness", [["", "— choose —"], ["v", "Cold / cough / viral sore throat / viral fever"], ["d", "Watery diarrhoea"], ["b", "Clear bacterial infection (e.g. pneumonia, cellulitis, UTI)"], ["s", "Sepsis / severe infection"], ["m", "Culture shows multidrug-resistant organism"]])}</div><div class="checks" style="margin-top:8px">${chk("cul", "Culture taken before starting")}${chk("stop", "Stop date / duration written")}${chk("rev", "Reviewed at 48–72 h")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, ab = g("ab").value, grp = G[ab], ill = g("ill").value, out = U.$(".out", el), L = [];
      L.push(`<b>${ab}</b> is a <b>${grp}</b> antibiotic${grp === "Access" ? " — appropriate first/second choice for common infections" : grp === "Watch" ? " — broader spectrum; use only when it clearly beats Access options; stewardship priority" : " — last resort for multidrug-resistant infection; needs approval/monitoring"}.`);
      if (ill === "v") L.push("<b>No antibiotic needed</b> for most colds, coughs, viral sore throats and viral fever — symptom care and safety-net advice.");
      if (ill === "d") L.push("Watery diarrhoea: ORS (+ zinc in children); antibiotics only for bloody diarrhoea/dysentery or suspected cholera.");
      if (ill === "b" && grp !== "Access") L.push("Clear bacterial infection: check whether an Access antibiotic is recommended first (see the disease page).");
      if (ill === "s" && grp === "Access") L.push("Sepsis: follow the sepsis page — Watch drugs may be justified empirically; take cultures and de-escalate at 48–72 h.");
      if (ill === "m" && grp !== "Reserve") L.push("MDR organism: choose by sensitivity report; Reserve drugs only if no Access/Watch option is active.");
      if (grp === "Reserve" && ill !== "m") L.push("<b>Reserve drug without a proven/suspected MDR organism — reconsider.</b>");
      const miss = [["cul", "take cultures before starting (serious infections)"], ["stop", "write a stop date"], ["rev", "review at 48–72 h (IV→oral, narrow, or stop)"]].filter(([k]) => !c(k)).map(([, t]) => t);
      if (ill && miss.length) L.push("Still to do: " + miss.join("; ") + ".");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* o2check: IMNCI 2024 §3.4 (child flows, SpO2 >90%); Merck supplemental oxygen (Jul 2026), mechanical ventilation (Jun 2026) */
  o2check(el, U) {
    el.innerHTML = `<h4>Oxygen: start, flow and escalation</h4><div class="row">${sel("who", "Patient", [["c", "Child"], ["p", "Preterm / LBW baby"], ["a", "Adult"]])}<label>SpO₂ %<input type="number" data-k="sat" placeholder="e.g. 86"></label><label>Resp rate /min<input type="number" data-k="rr" placeholder="e.g. 60"></label>${sel("dev", "Child device", [["np", "Nasal prongs"], ["hb", "Head box"]])}</div><div class="row"><label>pH (if ABG)<input type="number" data-k="ph" step="0.01" placeholder="e.g. 7.30"></label><label>PaCO₂ mmHg<input type="number" data-k="co2" placeholder="e.g. 48"></label></div><div class="checks" style="margin-top:8px">${chk("dist", "Severe distress (grunting, indrawing, head nodding, unable to drink)")}${chk("cy", "Central cyanosis despite high-flow oxygen")}${chk("air", "Cannot protect airway / falling consciousness")}${chk("chr", "Chronic CO₂ retainer (e.g. COPD)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), who = g("who").value, dev = g("dev").value, out = U.$(".out", el), L = [];
      const sat = n("sat"), rr = n("rr"), ph = n("ph"), co2 = n("co2");
      if (who !== "a") {
        const need = (sat > 0 && sat < 90) || c("dist");
        if (need) {
          const fl = who === "p" ? "0.5–1 L/min (up to 2 L/min if severe)" : dev === "hb" ? (sat > 0 && sat < 85 || c("dist") ? "high 5–6 L/min" : "moderate 3–5 L/min") : (sat > 0 && sat < 85 || c("dist") ? "high 1–2 L/min" : "moderate 0.5–1 L/min");
          L.push(`<b>Give oxygen</b> by ${who === "p" ? "nasal prongs" : dev === "hb" ? "head box" : "nasal prongs"}: ${fl}; titrate to keep SpO₂ &gt;90% (IMNCI).`);
        } else if (sat) L.push("SpO₂ ≥90% and no severe distress: oxygen not required now; reassess.");
        if (rr > 70) L.push("RR &gt;70 is a sign of severe respiratory distress (IMNCI).");
        if (c("cy")) L.push("<b>Central cyanosis despite high-flow oxygen → urgent referral for assisted ventilation (CPAP/ventilator).</b>");
        L.push("Wean: trial off when stable; stop if SpO₂ stays &gt;90% in room air; recheck after 30 min on the first day.");
      } else {
        if ((sat > 0 && sat <= 88) || c("dist")) L.push(`<b>Acute oxygen indicated</b> (SpO₂ ≤88% or distress)${c("chr") ? " — controlled low-flow oxygen and ABG because of CO₂ retention" : ""}; titrate by oximetry; treat the cause.`);
        const vent = [rr > 30 && "RR &gt;30", sat > 0 && sat <= 90 && c("dist") && "SpO₂ not &gt;90% despite oxygen", ph > 0 && ph < 7.25 && "pH &lt;7.25", co2 > 50 && !c("chr") && "PaCO₂ &gt;50", c("air") && "airway at risk"].filter(Boolean);
        if (vent.length) L.push(`<b>Consider ventilatory support</b> (high-flow/NIV/intubation): ${vent.join(", ")}. Decide early — not in extremis.`);
        if (!L.length) L.push("Enter SpO₂, RR and ABG if available.");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* outbreakcheck: Bhutan VPD surveillance guideline (NEWARS); CDC Principles of Epidemiology L6 s2 */
  outbreakcheck(el, U) {
    el.innerHTML = `<h4>Outbreak check: report? attack rate</h4><div class="row"><label>Cases now<input type="number" data-k="cs" placeholder="e.g. 14"></label><label>Usual cases (same place/period)<input type="number" data-k="ex" placeholder="e.g. 2"></label><label>Population at risk<input type="number" data-k="pop" placeholder="e.g. 220"></label></div><div class="checks" style="margin-top:8px">${chk("vpd", "Vaccine-preventable disease suspected (measles/rubella, AFP, diphtheria, pertussis, neonatal tetanus)")}${chk("rash", "Fever with maculopapular rash")}${chk("lab", "Laboratory-confirmed measles or rubella")}${chk("meal", "Cases shared one meal/event")}${chk("death", "Unusual severity or deaths")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), out = U.$(".out", el), L = [];
      const cs = n("cs"), ex = n("ex"), pop = n("pop");
      if (c("vpd") || c("rash")) L.push("<b>Immediately notifiable</b> — report now via NEWARS (web/SMS), fill the case-based form, sample to RCDC in cold chain; case investigation within 48 h.");
      if (c("lab")) L.push("<b>One lab-confirmed measles/rubella case = outbreak</b> (elimination setting) — public health response, contact tracing, active case search.");
      if (cs > 0 && ex >= 0 && g("ex").value !== "" && cs > ex) L.push(`${cs} cases vs ${ex} expected — <b>more than expected: possible outbreak</b>. Event report via NEWARS; verify diagnosis; write a case definition; line list.`);
      else if (cs > 0 && g("ex").value !== "") L.push("Not above the expected number — a cluster at most; keep watching and report routinely (including zero reports).");
      if (cs > 0 && pop > 0) L.push(`Attack rate = ${cs}/${pop} = <b>${(100 * cs / pop).toFixed(1)}%</b>.`);
      if (c("meal")) L.push("Shared meal/event: likely point source — food history of cases and non-cases (cohort), keep food samples, stop serving suspect food.");
      if (c("death")) L.push("Unusual severity/deaths: inform district health officer and RCDC immediately.");
      if (cs > 5 && (c("vpd") || c("rash"))) L.push("Large measles/rubella outbreak: samples from the first 5 suspected cases; later 5–10 every 2–3 months if prolonged.");
      if (!L.length) L.push("Enter cases, expected number and population, tick features.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* assaultcheck: Merck sexual assault (Oct 2026); Bhutan HIV guideline 2024 PEP (≤72 h, TDF+3TC+DTG 28 d) */
  assaultcheck(el, U) {
    el.innerHTML = `<h4>After assault: what is still in time?</h4><div class="row"><label>Hours since assault<input type="number" data-k="h" placeholder="e.g. 10"></label><label>Age years<input type="number" data-k="age" placeholder="e.g. 22"></label><label>Weight kg<input type="number" data-k="wt" placeholder="e.g. 55"></label></div><div class="checks" style="margin-top:8px">${chk("sex", "Sexual assault with penetration")}${chk("fem", "Female, could become pregnant")}${chk("preg", "Pregnancy test positive")}${chk("hiv", "Known HIV-positive (survivor)")}${chk("hbv", "Documented hepatitis B immunity")}${chk("risk", "Anal penetration, bleeding or multiple assailants")}${chk("inj", "Significant injury / strangulation")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, h = U.num(g("h")), age = U.num(g("age")), wt = U.num(g("wt")), out = U.$(".out", el), L = [];
      if (c("inj")) L.push("<b>Treat injuries first</b> (trauma assessment; strangulation needs neck/airway review).");
      if (age > 0 && age < 18) L.push("Minor — child-protection pathway in addition to medical care.");
      if (c("sex") && g("h").value !== "") {
        if (c("hiv")) L.push("Survivor already HIV-positive: PEP not needed — link to HIV care.");
        else if (h <= 72) L.push(`<b>HIV PEP: start now</b> (${h} h; best &lt;4 h, limit 72 h) — TDF + 3TC + DTG daily for 28 days${c("risk") ? "; higher-risk exposure" : ""}. Baseline HIV test but do not wait for it.`);
        else L.push("&gt;72 h: HIV PEP no longer indicated — plan HIV testing.");
        if (c("fem") && !c("preg")) L.push(h <= 72 ? "Emergency contraception: levonorgestrel 1.5 mg now (oral works best ≤72 h)." : h <= 120 ? "Emergency contraception: oral less effective after 72 h — copper IUD up to 5 days (120 h)." : "Beyond 5 days: no emergency contraception; repeat pregnancy test later.");
        if (c("preg")) L.push("Pregnancy test positive (pre-existing): no EC; avoid doxycycline — specialist choice for chlamydia cover.");
        L.push(`STI prophylaxis: ceftriaxone ${wt >= 150 ? "1 g" : "500 mg"} IM once${c("preg") ? "" : " + doxycycline 100 mg BD × 7 days"}${c("fem") ? " + metronidazole 500 mg BD × 7 days" : ""}.`);
        L.push(c("hbv") ? "Hepatitis B: immune — no vaccine needed." : "Hepatitis B vaccine today, then at 1 and 6 months (no HBIG).");
        if (age >= 9 && age <= 26) L.push("HPV vaccine if unvaccinated.");
      } else if (!c("inj")) L.push("Enter hours since assault and tick findings.");
      L.push("Consent for exam/evidence/police; chaperone; plain legible notes; follow-up in 2 weeks.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* fluorcheck: CDC About fluoride / dental fluorosis (May 2024); Merck Caries (Aug 2026) */
  fluorcheck(el, U) {
    el.innerHTML = `<h4>Child toothpaste amount and caries risk</h4><div class="row"><label>Age years<input type="number" data-k="age" step="0.5" placeholder="e.g. 2"></label></div><div class="checks" style="margin-top:8px">${chk("nob", "Not brushed twice daily with fluoride toothpaste")}${chk("sug", "Sugary snacks/drinks between meals (incl. sweet tea)")}${chk("bot", "Sleeps with bottle of milk/sweet drink")}${chk("spot", "White chalky spots or brown cavities")}${chk("pain", "Tooth pain or swelling")}${chk("sw", "Swallows toothpaste / uses adult amount")}${chk("mot", "Mother/sibling has many cavities")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, age = U.num(g("age")), out = U.$(".out", el), L = [];
      if (g("age").value !== "") {
        if (age < 2) L.push("Under 2: ask a dental/health worker before fluoride products (CDC); if used, no more than a <b>grain of rice</b>.");
        else if (age < 3) L.push("Under 3: no more than a <b>grain of rice</b> of fluoride toothpaste, twice daily; adult brushes.");
        else if (age <= 6) L.push("3–6 years: no more than a <b>pea-size</b> amount, twice daily; supervise; spit, don't swallow.");
        else L.push("Over 6: fluoride toothpaste twice daily for life.");
        if (age < 8) L.push("Fluorosis risk while enamel forms (to ~8 years) — keep to the recommended amount.");
      }
      const risk = ["nob", "sug", "bot", "spot", "mot"].filter(c).length;
      if (c("pain")) L.push("<b>Pain/swelling — dental referral now</b> (possible abscess; see Toothache).");
      if (c("spot")) L.push("Early decay seen — refer to dental unit: fluoride varnish, silver diamine fluoride or fillings.");
      if (risk >= 2) L.push(`<b>Higher caries risk</b> (${risk} risk factors): stop night bottle/sugar in drinks, brush twice daily, varnish at dental visits, sealants on molars.`);
      else if (risk === 1) L.push("One risk factor — correct it and review at next child health visit.");
      if (c("sw")) L.push("Swallowing toothpaste: use children's toothpaste and the correct amount; teach spitting.");
      if (!L.length) L.push("Enter age and tick findings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
