/* N-229 calculators: whosscalc, gacalc, neckcalc, vomcalc, psicalc */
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
  const build2 = (el, U, title, nums, checks, fn) => build(el, U, title, nums, checks, (vf, gf) => { const v = {}, g = {}; nums.forEach(a => { const x = vf(a[0]); v[a[0]] = isNaN(x) ? null : x; }); checks.forEach(a => { g[a[0]] = gf(a[0]); }); return fn(v, g); });
window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
  whosscalc: function (el, U) {
    build2(el, U, "WHO surgical safety checklist", [["mins", "Minutes since antibiotic prophylaxis given", "e.g. 30"]], [["id", "Sign in: identity, site, procedure, consent confirmed"], ["mark", "Sign in: site marked"], ["mach", "Sign in: anaesthesia machine/medicines checked, pulse oximeter on"], ["risk", "Sign in: allergy, airway/aspiration, blood loss risk reviewed"], ["intro", "Time out: team introduced by name and role"], ["crit", "Time out: critical events discussed, imaging displayed"], ["count", "Sign out: instrument, swab, needle counts correct"], ["spec", "Sign out: specimen labelled, equipment issues, recovery concerns"]], (v, g) => {
      const m = v.mins; if (m == null || m < 0 || m > 600) return null; const L = []; const miss = [];
      [["id", "identity/site/consent"], ["mark", "site marking"], ["mach", "machine/oximeter check"], ["risk", "risk review"], ["intro", "team introductions"], ["crit", "critical events/imaging"], ["count", "counts"], ["spec", "specimen/handover"]].forEach(x => { if (!g[x[0]]) miss.push(x[1]); });
      L.push(m <= 60 ? "Antibiotic given " + m + " min before incision: within 60-minute window." : "Antibiotic given " + m + " min ago: outside 60-minute window — re-dose before incision.");
      L.push(miss.length ? "Outstanding: " + miss.join(", ") + ". Do not proceed to the next phase until complete." : "All three phases complete.");
      if (!g.count) L.push("Count not confirmed: do not close/leave until counts correct or imaging excludes retained item.");
      return L;
    });
  },
  gacalc: function (el, U) {
    build2(el, U, "General anaesthesia readiness", [["asa", "ASA physical status (1–6)", "e.g. 2"], ["food", "Hours since last food/formula", "e.g. 8"], ["clear", "Hours since clear fluids", "e.g. 3"]], [["emerg", "Emergency surgery"], ["airway", "Predicted difficult airway"], ["mh", "Personal/family history of malignant hyperthermia"], ["child", "Child"], ["ponv", "PONV risk (female, non-smoker, history, opioids)"]], (v, g) => {
      const a = v.asa, f = v.food, c = v.clear; if (a == null || a < 1 || a > 6 || (f != null && (f < 0 || f > 72)) || (c != null && (c < 0 || c > 72))) return null; const L = [];
      L.push("ASA " + Math.round(a) + (g.emerg ? "E" : "") + ": " + ["healthy", "mild systemic disease", "severe systemic disease", "severe disease, constant threat to life", "moribund", "brain-dead organ donor"][Math.round(a) - 1] + ".");
      const cl = g.child ? 1 : 2; const fasted = (f == null || f >= 6) && (c == null || c >= cl);
      if (g.emerg) L.push("Emergency: treat as full stomach — rapid sequence induction."); else L.push(fasted ? "Fasting adequate (food ≥ 6 h, clear fluids ≥ " + cl + " h)." : "Not adequately fasted — delay elective case or RSI if urgent.");
      if (c != null && c > 6) L.push("Prolonged clear-fluid fast: encourage clear fluids up to " + cl + " h before.");
      L.push("Monitoring: pulse oximetry (mandatory), waveform capnography, BP, ECG, temperature; trained anaesthetist present throughout.");
      if (g.airway) L.push("Difficult airway: plan A–D, video laryngoscope, senior help, awake technique if indicated.");
      if (g.mh) L.push("MH risk: volatile-free TIVA, no suxamethonium, dantrolene available.");
      if (g.ponv) L.push("PONV prophylaxis: dexamethasone + ondansetron.");
      if (a >= 3) L.push("ASA ≥ 3: optimise comorbidities, consider HDU/ICU after surgery.");
      return L;
    });
  },
  neckcalc: function (el, U) {
    build2(el, U, "Adult neck mass risk", [["age", "Age (years)", "e.g. 55"], ["wk", "Duration (weeks)", "e.g. 4"], ["size", "Size (cm)", "e.g. 2.5"]], [["fixed", "Fixed, firm or ulcerated"], ["tob", "Tobacco/doma (betel) or heavy alcohol"], ["sym", "Hoarseness, dysphagia, otalgia, nasal obstruction/epistaxis"], ["bsym", "Weight loss, night sweats, fever"], ["infect", "Clear recent infection (sore throat, dental)"], ["tb", "Matted nodes, sinus, TB contact"]], (v, g) => {
      const a = v.age, w = v.wk, s = v.size; if (a == null || a < 18 || a > 110 || w == null || w < 0 || w > 520 || (s != null && (s < 0.2 || s > 20))) return null; const L = []; const r = [];
      if (w >= 2 && !g.infect) r.push("persistent ≥ 2 weeks"); if (s != null && s > 1.5) r.push("> 1.5 cm"); if (g.fixed) r.push("fixed/firm/ulcerated"); if (a > 40) r.push("age > 40"); if (g.tob) r.push("tobacco/doma/alcohol"); if (g.sym) r.push("aerodigestive symptoms"); if (g.bsym) r.push("B symptoms");
      const high = r.length >= 1 && !(g.infect && w < 2 && !g.fixed && !g.sym);
      if (high) { L.push("Increased risk of malignancy: " + r.join(", ") + "."); L.push("Contrast CT/MRI neck, ultrasound-guided FNA (not open biopsy), full ENT exam with flexible endoscopy."); }
      else { L.push("Low risk (likely reactive)."); L.push("No routine antibiotics unless bacterial infection; reassess within 2 weeks — escalate if persists."); }
      if (g.tb) L.push("Suspect TB lymphadenitis: FNA for cytology, AFB and GeneXpert; chest X-ray, HIV test.");
      if (g.bsym) L.push("B symptoms: consider lymphoma — FNA with flow cytometry, core/excision biopsy.");
      return L;
    });
  },
  vomcalc: function (el, U) {
    build2(el, U, "Vomiting in a child", [["age", "Age (months)", "e.g. 24"], ["wt", "Weight (kg)", "e.g. 12"], ["days", "Duration (days)", "e.g. 1"]], [["bile", "Bilious (green) vomit"], ["proj", "Projectile, after feeds"], ["blood", "Blood in vomit or stool / severe abdominal pain"], ["neuro", "Drowsy, bulging fontanelle, neck stiffness, headache"], ["breath", "Fast/deep breathing"], ["shock", "Signs of shock / severe dehydration"], ["diarr", "Diarrhoea present"]], (v, g) => {
      const a = v.age, w = v.wt, d = v.days; if (a == null || a < 0 || a > 216 || w == null || w < 1 || w > 120 || (d != null && (d < 0 || d > 90))) return null; const L = []; const rf = [];
      if (g.bile) rf.push("bilious — malrotation/volvulus, urgent surgical review"); if (g.proj && a <= 4) rf.push("projectile in young infant — pyloric stenosis (US)"); if (g.blood) rf.push("blood/abdominal pain — intussusception/surgical"); if (g.neuro) rf.push("neurological — meningitis/raised ICP"); if (g.breath) rf.push("fast breathing — check glucose/ketones (DKA)"); if (g.shock) rf.push("shock — IV fluid bolus 10 mL/kg, emergency care"); if (!g.diarr) rf.push("no diarrhoea — consider non-GI cause (UTI, DKA, ICP)"); if (d != null && d > 3) rf.push("> 3 days"); if (a < 3) rf.push("age < 3 months");
      L.push(rf.length ? "Red flags/alerts: " + rf.join("; ") + "." : "No red flags: likely gastroenteritis.");
      if (!g.shock) { L.push("ORS: 5 mL every 1–2 minutes, increase as tolerated; continue breastfeeding."); L.push("Some dehydration: ORS 75 mL/kg = " + Math.round(75 * w) + " mL over 4 h."); }
      if (a >= 6 && !g.bile && !g.neuro) L.push("Ondansetron single oral dose 0.15 mg/kg = " + Math.min(8, Math.round(0.15 * w * 10) / 10) + " mg (off-label; may increase diarrhoea).");
      if (g.diarr) L.push("Zinc " + (a < 6 ? "10" : "20") + " mg daily for 10–14 days.");
      L.push("Safety-net: return if green vomit, drowsy, no urine 8–12 h, blood, persistent vomiting.");
      return L;
    });
  },
  psicalc: function (el, U) {
    build2(el, U, "Patient safety incident actions", [["sev", "Harm level (0 near miss, 1 none, 2 low, 3 moderate, 4 severe, 5 death)", "e.g. 3"]], [["never", "Never event (wrong site, retained object, wrong route)"], ["med", "Medication-related"], ["staff", "Staff member distressed"], ["equip", "Equipment involved"]], (v, g) => {
      const s = v.sev; if (s == null || s < 0 || s > 5) return null; const k = Math.round(s); const L = [];
      L.push(["Near miss", "No-harm incident", "Low harm", "Moderate harm", "Severe harm", "Death"][k] + ": make the patient safe, treat harm, report in the incident system.");
      if (k >= 2) L.push("Open disclosure: tell patient/family promptly (within 24 h), apologise, explain next steps, document; follow up with findings."); else L.push("Disclosure for no-harm incidents is encouraged; near misses — share learning.");
      if (k >= 3 || g.never) L.push("Formal systems analysis (root cause analysis / London protocol) with action plan; inform management.");
      if (g.never) L.push("Never event: escalate immediately; review barriers that failed.");
      if (g.equip) L.push("Quarantine equipment and preserve evidence.");
      if (g.med) L.push("Also report to pharmacovigilance/medication safety; consider forcing functions.");
      if (g.staff) L.push("Support staff (second victim): debrief, peer support, no blame for human error.");
      L.push("Prefer strong actions (standardisation, forcing functions) over retraining alone; share lessons.");
      return L;
    });
  }
});
})();
