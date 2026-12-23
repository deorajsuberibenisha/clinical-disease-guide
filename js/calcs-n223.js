/* Calculators for batch N-223 (23 Dec 2026): stridorcalc, oacalc, nihlcalc, hpvcalc, vhcalc.
   Sources as named on each page: stridor reviews; RCP/BOHRF occupational asthma; NIOSH noise; WHO HPV 2022; SAGE hesitancy. */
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

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    stridorcalc(el, U) {
      build(el, U, "Stridor: likely cause and action", [["age", "Age (months)", "e.g. 18"], ["wt", "Weight (kg)", "e.g. 11"], ["spo2", "SpO₂ (%)", "e.g. 96"]],
        [["acute", "Acute onset (hours–days)"], ["bark", "Barking cough / coryza"], ["fever", "High fever / toxic"], ["drool", "Drooling / tripod / muffled voice"], ["choke", "Choking episode / sudden onset, afebrile"], ["urtic", "Urticaria / swelling / allergen"], ["rest", "Stridor at rest / marked recession"], ["noresp", "Not improving with croup treatment"], ["supine", "Infant, worse supine/feeding, since early weeks"], ["biph", "Biphasic stridor"], ["intub", "Previous intubation"], ["unvacc", "Unvaccinated (DPT/Hib)"]],
        (v, g) => {
          const a = v("age"), w = v("wt"), s = v("spo2"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 216)) || (!isNaN(w) && (w < 1 || w > 120)) || (!isNaN(s) && (s < 40 || s > 100))) return null;
          const severe = g("rest") || (!isNaN(s) && s < 92);
          if (g("urtic")) L.push("<b>Anaphylaxis: IM adrenaline 0.01 mg/kg (max 0.5 mg) now.</b>");
          if (g("drool") || (g("fever") && g("noresp"))) L.push("<b>Epiglottitis/bacterial tracheitis: do not examine throat; keep calm with parent; senior anaesthesia + ENT for airway in theatre; IV ceftriaxone after airway secured.</b>");
          if (g("choke")) L.push("<b>Foreign body: rigid bronchoscopy; if complete obstruction, back blows/thrusts (infant chest thrusts).</b>");
          if (g("unvacc") && g("fever")) L.push("Unvaccinated: consider diphtheria (grey membrane) — isolate, antitoxin, notify.");
          if (g("bark") && !g("drool") && !g("choke")) {
            const dose = !isNaN(w) ? ` (${(Math.min(0.15 * w, 10)).toFixed(1)}–${(Math.min(0.6 * w, 10)).toFixed(1)} mg)` : "";
            L.push(`Croup: oral dexamethasone 0.15–0.6 mg/kg${dose}.` + (severe ? " <b>Moderate/severe: nebulised adrenaline, observe ≥ 2–4 h, oxygen.</b>" : ""));
          }
          if (!g("acute") && (g("supine") || g("biph") || g("intub"))) L.push(g("supine") && !g("biph") ? "Likely laryngomalacia: reassure if feeding/growing well; ENT if feeding difficulty, apnoea, failure to thrive." : "Chronic/biphasic stridor: fixed lesion (subglottic stenosis/haemangioma, vocal cord palsy, vascular ring) — ENT laryngoscopy/bronchoscopy.");
          if (!isNaN(a) && a < 6 && g("bark")) L.push("Croup-like illness &lt; 6 months: consider structural lesion.");
          if (severe && !L.some(x => x.includes("<b>"))) L.push("<b>Severe obstruction: oxygen, senior help, prepare for airway management.</b>");
          if (!L.length) L.push("Tick features to narrow the cause.");
          return L;
        });
    },

    oacalc(el, U) {
      build(el, U, "Serial peak flow: work effect", [["pw", "Mean PEF on work days (L/min)", "e.g. 380"], ["pr", "Mean PEF on rest days (L/min)", "e.g. 450"], ["rpd", "Readings per day", "e.g. 4"], ["wks", "Weeks recorded", "e.g. 4"], ["dv", "Mean diurnal variation on work days (%)", "e.g. 22"]],
        [["onset", "Adult-onset or worsening asthma"], ["better", "Better on rest days / holidays"], ["rhin", "Work-related rhinitis first"], ["sens", "Known sensitiser (flour, isocyanate, latex, wood dust)"], ["acute", "Single high-level irritant exposure"], ["still", "Still working with exposure"]],
        (v, g) => {
          const pw = v("pw"), pr = v("pr"), r = v("rpd"), wk = v("wks"), dv = v("dv"), L = [];
          if ([pw, pr].some(x => !isNaN(x) && (x < 50 || x > 900)) || (!isNaN(r) && (r < 1 || r > 12)) || (!isNaN(wk) && (wk < 0 || wk > 20)) || (!isNaN(dv) && (dv < 0 || dv > 100))) return null;
          if (g("acute")) L.push("Single high-level irritant exposure: consider irritant-induced asthma (RADS).");
          const clues = ["onset", "better", "rhin", "sens"].filter(g).length;
          if (clues) L.push(`${clues} clinical clue${clues > 1 ? "s" : ""} for work-related asthma.`);
          if (!isNaN(pw) && !isNaN(pr)) {
            const diff = (pr - pw) / pr * 100;
            L.push(`Work-day PEF ${diff.toFixed(0)}% lower than rest days — ${diff >= 15 ? "<b>marked work effect</b>" : diff >= 5 ? "possible work effect" : "no clear work effect"}.`);
          }
          if (!isNaN(dv)) L.push(`Diurnal variation ${dv}% on work days${dv > 20 ? " (increased)" : ""}.`);
          if ((!isNaN(r) && r < 4) || (!isNaN(wk) && wk < 3)) L.push("Record ≥ 4 readings/day for ≥ 3 weeks (work and rest) for valid analysis (OASYS).");
          if (!g("still")) L.push("Not currently exposed: PEF record unhelpful — specific IgE/skin tests, specialist.");
          if (clues >= 2 || (!isNaN(pw) && !isNaN(pr) && (pr - pw) / pr >= 0.15)) L.push("<b>Refer to occupational/respiratory specialist; aim for removal from exposure within 12 months of symptoms.</b>");
          if (!L.length) L.push("Enter PEF averages or tick clues.");
          return L;
        });
    },

    nihlcalc(el, U) {
      build(el, U, "Noise dose (NIOSH 85 dBA, 3-dB exchange)", [["db", "Noise level (dBA)", "e.g. 94"], ["hrs", "Hours exposed per day", "e.g. 4"], ["t2", "4 kHz threshold (dB HL)", "e.g. 45"], ["t1", "2 kHz threshold (dB HL)", "e.g. 20"], ["t3", "8 kHz threshold (dB HL)", "e.g. 25"]],
        [["prot", "Using hearing protection"], ["asym", "Asymmetric hearing loss"], ["sudden", "Sudden loss"]],
        (v, g) => {
          const db = v("db"), h = v("hrs"), t2 = v("t2"), t1 = v("t1"), t3 = v("t3"), L = [];
          if ((!isNaN(db) && (db < 40 || db > 160)) || (!isNaN(h) && (h < 0 || h > 24)) || [t1, t2, t3].some(x => !isNaN(x) && (x < -10 || x > 130))) return null;
          if (g("sudden")) L.push("<b>Sudden hearing loss: urgent ENT (steroids within days).</b>");
          if (g("asym")) L.push("<b>Asymmetric loss: MRI internal auditory meatus (vestibular schwannoma).</b>");
          if (!isNaN(db)) {
            const allowed = 8 / Math.pow(2, (db - 85) / 3);
            L.push(`Permissible time at ${db} dBA: ${allowed >= 1 ? allowed.toFixed(1) + " h" : (allowed * 60).toFixed(0) + " min"}.`);
            if (!isNaN(h)) { const dose = h / allowed * 100; L.push(`Daily noise dose ${dose.toFixed(0)}% — ${dose > 100 ? "<b>exceeds limit</b>: engineering controls, hearing protection, hearing conservation programme" : dose >= 50 ? "action level: hearing conservation programme" : "within limit"}${g("prot") && dose > 100 ? " (check protector fit/attenuation)" : ""}.`); }
          }
          if (!isNaN(t2) && !isNaN(t1) && !isNaN(t3)) L.push(t2 - t1 >= 10 && t2 - t3 >= 10 ? "<b>4 kHz notch present — consistent with NIHL.</b>" : "No clear 4 kHz notch.");
          if (!L.length) L.push("Enter noise level and hours.");
          return L;
        });
    },

    hpvcalc(el, U) {
      build(el, U, "HPV vaccine schedule (WHO 2022)", [["age", "Age (years)", "e.g. 11"], ["prior", "Doses already received", "e.g. 0"]],
        [["male", "Male"], ["immuno", "HIV / immunocompromised"], ["preg", "Pregnant"]],
        (v, g) => {
          const a = v("age"), p = v("prior"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 100)) || (!isNaN(p) && (p < 0 || p > 5))) return null;
          if (isNaN(a)) return ["Enter age."];
          if (a < 9) return ["Under 9: not yet eligible (start at 9)."];
          if (g("preg")) return ["Pregnant: defer vaccination until after pregnancy (inadvertent dose not harmful)."];
          const pd = isNaN(p) ? 0 : p;
          let need;
          if (g("immuno")) need = 3;
          else if (a <= 20) need = 1;
          else need = 2;
          const txt = g("immuno") ? "at least 2, ideally 3 doses (0, 1–2, 6 months)" : a <= 14 ? "1 or 2 doses (primary target)" : a <= 20 ? "1 or 2 doses" : "2 doses, 6 months apart";
          L.push(`<b>${g("male") ? "Boy/male (secondary target where programme includes males): " : ""}${txt}.</b>`);
          L.push(pd >= need ? "Schedule complete per WHO minimum — follow national policy for additional doses." : `Doses still due (WHO minimum): ${need - pd}.`);
          if (!g("male") && a >= 25) L.push("Benefit lower after sexual debut; cervical screening remains essential.");
          L.push("Observe 15 minutes seated after injection.");
          return L;
        });
    },

    vhcalc(el, U) {
      build(el, U, "Vaccine hesitancy: tailored approach", [],
        [["safety", "Worried about safety / side effects"], ["myth", "Believes a myth (autism, infertility)"], ["trust", "Distrusts health system / government"], ["risk", "Thinks disease is rare or mild"], ["natural", "Prefers 'natural immunity'"], ["access", "Hard to reach clinic / cost / time"], ["info", "Confused by social media information"], ["religion", "Religious / cultural concern"], ["many", "Worried about too many vaccines at once"]],
        (v, g) => {
          const L = [];
          const conf = ["safety", "myth", "trust", "info", "religion", "many"].filter(g).length, comp = ["risk", "natural"].filter(g).length, conv = g("access") ? 1 : 0;
          if (!conf && !comp && !conv) return ["Tick the family's concerns. Default: open with a presumptive recommendation."];
          L.push(`Main driver: ${conf >= comp && conf >= conv ? "confidence" : comp >= conv ? "complacency" : "convenience"}.`);
          L.push("Start: presumptive recommendation, then open questions and reflective listening (motivational interviewing).");
          if (g("safety") || g("many")) L.push("Safety: explain monitoring (AEFI), common mild effects, immune system handles many antigens daily.");
          if (g("myth")) L.push("Myth: lead with the fact, brief explanation of the myth's origin, restate the fact; avoid repeating the myth prominently.");
          if (g("trust") || g("religion")) L.push("Trust/culture: involve trusted community or religious leaders; respect, transparency.");
          if (g("info")) L.push("Misinformation: offer reliable sources, invite questions, follow up.");
          if (comp) L.push("Complacency: share local outbreak data and personal stories of disease impact.");
          if (conv) L.push("Convenience: outreach, flexible hours, same-day vaccination, remove costs.");
          L.push("Keep the door open; document discussion; revisit at every visit.");
          return L;
        });
    }
  });
})();
