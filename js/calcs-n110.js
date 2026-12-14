/* Calculators for batch N-110 (14 Dec 2026): mctriage, transferchk, ivfluid, procsed, lasttox.
   Sources as named on each page: START adult triage (CHEMM summary: walking → green; no breathing after airway opening → black; RR > 30,
   radial pulse absent/capillary refill > 2 s, or cannot follow commands → red; else yellow) and WHO MC-IITT (three-colour facility triage);
   Wales adult critical care transfer guideline 2024/25 and Wishaw transfer guideline (consultant decision, checklists, phone ahead, airway
   secured before transfer); NICE CG174 (adults: resuscitation 500 mL crystalloid Na 130–154 in < 15 min; maintenance 25–30 mL/kg/day water,
   ~1 mmol/kg/day Na, K, Cl, 50–100 g/day glucose; 20–25 mL/kg/day older/frail/renal/cardiac; obese → ideal weight) and NICE NG29 (children:
   Holliday–Segar; 10 mL/kg bolus < 10 min; isotonic 131–154; restrict 50–80% if ADH risk); NICE CG112 sedation in under 19s (fasting 2-4-6,
   not needed for minimal/N2O/verbal-contact moderate sedation; monitoring; staff skills; nitrous oxide/midazolam, ketamine for painful
   procedures); AAGBI LA toxicity (stop, help, oxygen, lipid 20% 1.5 mL/kg bolus, 15 mL/kg/h, repeat boluses at 5 and 10 min, double rate,
   max 12 mL/kg; benzodiazepine for seizures). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const r0 = x => Math.round(x), r1 = x => Math.round(x * 10) / 10;

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    mctriage(el, U) {
      el.innerHTML = `<h4>Mass casualty triage (START-type sieve; WHO MC-IITT colours)</h4>
<div class="checks">${chk("walk", "Can walk")}${chk("breath", "Breathing (after opening the airway if needed)")}${chk("rr", "Respiratory rate > 30/min (adult) or < 15 or > 45 (child)")}${chk("perf", "No radial pulse or capillary refill > 2 s")}${chk("cmd", "Cannot follow simple commands")}${chk("child", "Child (JumpSTART: give 5 rescue breaths if apnoeic with a pulse)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        let cat;
        if (g("walk")) cat = ["GREEN — minor", "Direct to a holding area; re-triage regularly — some will deteriorate (START)."];
        else if (!g("breath")) cat = g("child") ? ["BLACK — expectant/dead (only if no breathing after 5 rescue breaths)", "JumpSTART: child with a pulse but apnoeic → 5 rescue breaths; if breathing starts → RED (expert)."] : ["BLACK — dead/expectant", "No breathing after airway opened (START). Do not spend scarce resources; revisit when resources allow."];
        else if (g("rr") || g("perf") || g("cmd")) cat = ["RED — immediate", "Life-threatening problem (breathing, perfusion or mental status) — treat first: airway, haemorrhage control (START)."];
        else cat = ["YELLOW — delayed", "Serious but can wait a short time; reassess every 15–30 min (START; interval expert)."];
        L.push(`<b>${cat[0]}</b> — ${cat[1]}`);
        L.push("Only life-saving interventions during triage: open airway, control major bleeding (tourniquet/pressure), position (START; expert).");
        L.push("At the hospital door, WHO MC-IITT uses red / yellow / green; re-triage all patients after arrival (WHO).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    transferchk(el, U) {
      el.innerHTML = `<h4>Is the patient ready for referral transfer? (Wales 2024/25; expert)</h4>
<div class="checks">${chk("dec", "Senior/consultant decision; receiving doctor accepted the patient")}${chk("air", "Airway safe (or secured/intubated before leaving)")}${chk("ox", "SpO₂ ≥ 94% (88–92% COPD) with oxygen calculated for journey + 50% extra")}${chk("bleed", "External bleeding controlled; 2 working IV lines; fluids/blood running")}${chk("bp", "BP/heart rate stable for ≥ 30 min (or on stable infusion)")}${chk("glu", "Glucose checked and > 4 mmol/L")}${chk("spine", "Spine, fractures and chest drains secured")}${chk("esc", "Escort trained for patient's needs; drugs and monitor in vehicle")}${chk("docs", "Referral letter, imaging, consent, family informed")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const keys = [["dec", "senior decision / acceptance"], ["air", "airway"], ["ox", "oxygen"], ["bleed", "bleeding/IV access"], ["bp", "haemodynamic stability"], ["glu", "glucose"], ["spine", "immobilisation/drains"], ["esc", "escort and equipment"], ["docs", "documents/family"]];
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const miss = keys.filter(([k]) => !g(k));
        if (!miss.length) L.push("<b>Ready to transfer</b> — phone the receiving team on departure, monitor throughout, record observations every 15 min (Wishaw; interval expert).");
        else {
          L.push(`<b>Not ready — ${miss.length} item${miss.length > 1 ? "s" : ""} missing:</b> ${miss.map(x => x[1]).join(", ")}.`);
          if (!g("air")) L.push("Airway first: secure before transfer — the back of an ambulance on a mountain road is the worst place to intubate (Wales; expert).");
          if (!g("bp")) L.push("Resuscitate and stabilise before leaving unless the receiving centre is the only place definitive care (e.g. surgery for bleeding) can happen — then go with blood running (expert).");
        }
        L.push("Oxygen needed (L) = flow (L/min) × journey minutes × 1.5 (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    ivfluid(el, U) {
      el.innerHTML = `<h4>IV fluids: resuscitation bolus and maintenance (NICE CG174 adults, NG29 children)</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 60")}${sel("grp", "Patient", [["adult", "Adult"], ["frail", "Adult older/frail, renal or heart failure, malnourished"], ["child", "Child (> 28 days)"]])}${sel("adh", "Child at risk of raised ADH (meningitis, pneumonia, post-op, head injury)", [["0", "No"], ["1", "Yes"]])}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, L = [];
        const w = parseFloat(v("wt")), grp = v("grp");
        if (!(w > 0)) { out.innerHTML = ul(["Enter weight."]); return; }
        if (w > 250 || (grp === "child" && w > 80)) { out.innerHTML = ul(["Check weight (adult ≤ 250 kg; child ≤ 80 kg)."]); return; }
        if (grp === "child") {
          const hs = w <= 10 ? 100 * w : w <= 20 ? 1000 + 50 * (w - 10) : 1500 + 20 * (w - 20);
          const day = v("adh") === "1" ? [hs * 0.5, hs * 0.8] : [hs, hs];
          L.push(`<b>Resuscitation bolus:</b> ${r0(10 * w)} mL (10 mL/kg) glucose-free isotonic crystalloid (0.9% saline or Ringer's lactate) over < 10 min; reassess, repeat to 40–60 mL/kg (NICE NG29).`);
          L.push(`<b>Maintenance (Holliday–Segar):</b> ${r0(day[0])}${day[1] !== day[0] ? "–" + r0(day[1]) : ""} mL/day ≈ ${r1(day[0] / 24)}${day[1] !== day[0] ? "–" + r1(day[1] / 24) : ""} mL/h${v("adh") === "1" ? " (restricted to 50–80% for ADH risk)" : ""} of isotonic fluid with 5% glucose (e.g. 0.9% saline + 5% dextrose) (NICE NG29).`);
          L.push("Check sodium, glucose at least daily; weigh daily (NICE NG29).");
        } else {
          const ml = grp === "frail" ? [20, 25] : [25, 30], iw = w;
          L.push(`<b>Resuscitation bolus:</b> 500 mL crystalloid (Na 130–154: 0.9% saline or Ringer's lactate) over < 15 min; reassess, repeat up to 2 000 mL then seek expert help (NICE CG174).`);
          L.push(`<b>Maintenance:</b> water ${r0(ml[0] * iw)}–${r0(ml[1] * iw)} mL/day (${ml[0]}–${ml[1]} mL/kg) ≈ ${r0(ml[0] * iw / 24)}–${r0(ml[1] * iw / 24)} mL/h; Na, K, Cl ~${r0(iw)} mmol/day each; glucose 50–100 g/day (NICE CG174). Example: 5% dextrose–0.45% saline with 20 mmol KCl per litre (expert).`);
          if (w > 100) L.push("Obese: calculate using ideal body weight (NICE CG174).");
          L.push("Review daily: clinical fluid status, U&E, fluid balance; switch to oral as soon as possible (NICE CG174).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    procsed(el, U) {
      el.innerHTML = `<h4>Procedural sedation: safe to proceed? Doses (NICE CG112; expert)</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 20")}${sel("lvl", "Planned level", [["min", "Minimal (N₂O, oral/IN midazolam)"], ["mod", "Moderate (verbal contact kept)"], ["deep", "Deep / dissociative (ketamine IV/IM)"]])}${num("fast", "Hours since solids", "e.g. 6")}</div>
<div class="checks">${chk("asa", "ASA III or worse, or under 1 year")}${chk("airway", "Difficult airway (OSA, small jaw, big tonsils, Down syndrome)")}${chk("staff", "Separate trained person to monitor; ALS-skilled person present")}${chk("kit", "Suction, oxygen, bag-mask, airway kit, capnography/SpO₂, naloxone, flumazenil")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const w = parseFloat(v("wt")), lvl = v("lvl"), f = parseFloat(v("fast"));
        if (v("wt") !== "" && !(w > 0 && w <= 200)) { out.innerHTML = ul(["Weight must be 1–200 kg."]); return; }
        if (g("asa") || g("airway")) L.push("<b>High-risk patient</b> — sedation by an anaesthetist / in theatre preferred (NICE CG112; expert).");
        if (lvl !== "min" && !g("staff")) L.push("<b>Stop</b>: a separate trained person must monitor; deep sedation needs ALS skills in the team (NICE CG112).");
        if (lvl !== "min" && !g("kit")) L.push("<b>Stop</b>: resuscitation equipment and reversal drugs must be at the bedside (NICE CG112).");
        if (lvl === "min") L.push("Fasting not needed for minimal sedation or nitrous oxide (NICE CG112).");
        else if (lvl === "mod") L.push("Fasting not needed if verbal contact will be maintained; otherwise 2-4-6 rule (NICE CG112).");
        else L.push(v("fast") === "" ? "Deep sedation: fasting 2 h clear fluids, 4 h breast milk, 6 h solids — weigh urgency against risk (NICE CG112)." : f >= 6 ? "Fasting adequate (≥ 6 h solids)." : `Only ${f} h since solids — delay if elective; if urgent, senior decision (NICE CG112; expert).`);
        if (w > 0) {
          if (lvl === "min") L.push(`Midazolam oral 0.5 mg/kg = ${r1(Math.min(0.5 * w, 20))} mg (max 20 mg) or intranasal 0.3 mg/kg = ${r1(Math.min(0.3 * w, 10))} mg (max 10 mg) (expert).`);
          if (lvl === "mod") L.push(`Midazolam IV 0.05–0.1 mg/kg titrated: ${r1(0.05 * w)}–${r1(Math.min(0.1 * w, 5))} mg (max 5 mg initial); add opioid only for painful procedures (expert).`);
          if (lvl === "deep") L.push(`Ketamine IV 1–1.5 mg/kg = ${r1(w)}–${r1(1.5 * w)} mg over 1 min (top-up 0.5 mg/kg = ${r1(0.5 * w)} mg), or IM 4 mg/kg = ${r1(4 * w)} mg (NICE CG112 drug; doses expert).`);
          L.push(`Reversal: naloxone ${r1(Math.min(0.01 * w, 0.4) * 1000) / 1000} mg IV (10 microgram/kg; max 0.4 mg); flumazenil 10 microgram/kg (max 200 microgram) — ${r0(Math.min(10 * w, 200))} microgram (expert).`);
        }
        L.push("Discharge when vital signs normal, awake, back to baseline, tolerating fluids, with written advice (NICE CG112).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    lasttox(el, U) {
      el.innerHTML = `<h4>Local anaesthetic: maximum dose and toxicity rescue (AAGBI)</h4>
<div class="row">${num("wt", "Weight (kg) — use ideal weight if obese", "e.g. 70")}${sel("drug", "Local anaesthetic", [["lido", "Lignocaine (plain) — max 3 mg/kg (200 mg)"], ["lidoa", "Lignocaine + adrenaline — max 7 mg/kg (500 mg)"], ["bupi", "Bupivacaine — max 2 mg/kg (150 mg)"]])}${sel("conc", "Strength", [["1", "1% (10 mg/mL)"], ["2", "2% (20 mg/mL)"], ["0.5", "0.5% (5 mg/mL)"], ["0.25", "0.25% (2.5 mg/mL)"]])}</div>
<div class="checks">${chk("tox", "Signs of toxicity now: metallic taste, perioral tingling, agitation, seizure, arrhythmia or collapse")}${chk("arrest", "Cardiac arrest")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const w = parseFloat(v("wt")), d = v("drug"), c = parseFloat(v("conc"));
        if (v("wt") !== "" && !(w > 0 && w <= 200)) { out.innerHTML = ul(["Weight must be 1–200 kg."]); return; }
        if (w > 0) {
          const [pk, cap] = d === "lido" ? [3, 200] : d === "lidoa" ? [7, 500] : [2, 150];
          const mg = Math.min(pk * w, cap), mL = mg / (c * 10);
          L.push(`<b>Maximum dose:</b> ${r0(mg)} mg = <b>${r1(mL)} mL of ${c}%</b> (${pk} mg/kg, cap ${cap} mg) (expert; standard limits).`);
        }
        if (g("tox") || g("arrest")) {
          L.push("<b>LAST</b>: stop injecting; call for help; 100% oxygen, secure airway; IV access (AAGBI).");
          L.push("Seizures: small incremental benzodiazepine (diazepam/midazolam) (AAGBI).");
          if (w > 0) {
            const b = 1.5 * w, inf = 15 * w, mx = 12 * w;
            L.push(`<b>20% lipid emulsion:</b> bolus ${r0(b)} mL over 1 min, then infusion ${r0(inf)} mL/h; repeat bolus at 5 and 10 min if unstable; may double infusion to ${r0(2 * inf)} mL/h; max total ${r0(mx)} mL (AAGBI).`);
          } else L.push("Enter weight for lipid doses (1.5 mL/kg bolus, 15 mL/kg/h) (AAGBI).");
          if (g("arrest")) L.push("Cardiac arrest: continuous CPR — recovery may take > 1 hour; do not use lignocaine as antiarrhythmic; propofol is not a substitute for lipid (AAGBI).");
          L.push("After: monitor, check amylase/lipase (lipid pancreatitis), report (AAGBI).");
        } else L.push("Aspirate before injecting, inject slowly in small increments, talk to the patient — early warning signs are perioral tingling, metallic taste, dizziness, tinnitus (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
