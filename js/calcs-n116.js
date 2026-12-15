/* Calculators for batch N-116 (15 Dec 2026): pregrx, renaldose, naranjo, fitnote, mccdcheck.
   Sources as named on each page: AAFP 2003 editorial (FDA) on medication use in pregnancy (risk overestimated; untreated illness harms; termination
   from misperceived risk) + search summaries (all-or-none first ~2 weeks after conception; organogenesis ~weeks 3–8; warfarin 6–9 weeks;
   valproate highest AED risk; isotretinoin, high-dose methotrexate; lithium Ebstein; FDA removed A–X letters 2014/2015 PLLR); drug-specific
   pregnancy advice beyond these marked expert. Merck Drug excretion (renal clearance at 80 years about half that at 30) and Drug metabolism
   (liver disease, neonates, older adults; CYP450 induction/inhibition); Cockcroft–Gault formula (standard). Merck Adverse drug reactions
   (types A–F; 3–6% of admissions; risk factors older age, children, renal/hepatic impairment; rechallenge consideration; report to national
   pharmacovigilance); Naranjo algorithm (standard published tool). UK DWP fit note guidance (fit note only if condition affects fitness for
   work; 'may be fit' with phased return, altered hours, amended duties, workplace adaptations; work is good for health; shorter durations).
   WHO cause-of-death certification (underlying cause definition; certifier states sequence) + UNESCAP/CDC handbooks via search (Part 1 from
   direct cause on line a back to underlying cause on lowest line; consecutive lines; one condition per line; no mode of dying such as cardiac
   arrest; Part 2 contributing conditions; time intervals). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const txt = (k, t, ph) => `<label>${t}<input type="text" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const PREG = {
    para: ["Paracetamol", "ok", "Analgesic of choice at all stages (expert)."],
    nsaid: ["Ibuprofen / diclofenac (NSAIDs)", "caution", "Avoid from 20 weeks (oligohydramnios) and especially third trimester (ductus closure); short use earlier only if needed (expert)."],
    amox: ["Amoxicillin, co-amoxiclav, cefalexin, ceftriaxone", "ok", "Widely used in all trimesters (expert)."],
    azi: ["Azithromycin / erythromycin", "ok", "Acceptable when indicated (expert)."],
    metro: ["Metronidazole", "ok", "Acceptable when indicated; avoid high single dose in first trimester (expert)."],
    nitro: ["Nitrofurantoin", "caution", "Fine for UTI but avoid near term (neonatal haemolysis) (expert)."],
    ctx: ["Co-trimoxazole", "caution", "Folate antagonist — avoid first trimester unless essential (give folic acid); avoid near term; continue for HIV prophylaxis per programme (expert)."],
    doxy: ["Doxycycline / tetracycline", "avoid", "Avoid after ~15 weeks (teeth, bone) (expert)."],
    cipro: ["Ciprofloxacin", "caution", "Use only if no alternative (expert)."],
    ace: ["ACE inhibitors / ARBs (enalapril, losartan)", "avoid", "Stop when pregnancy confirmed — fetal renal failure, oligohydramnios in 2nd–3rd trimester; switch to labetalol/nifedipine/methyldopa (expert)."],
    bp: ["Labetalol, nifedipine, methyldopa", "ok", "Preferred antihypertensives (expert; see hypertension in pregnancy pages)."],
    warf: ["Warfarin", "avoid", "Embryopathy with exposure at 6–9 weeks (CMAJ review via summary); switch to LMWH (enoxaparin) — specialist for mechanical valves."],
    valp: ["Sodium valproate", "avoid", "Highest teratogenic risk of antiseizure drugs (neural tube, cognitive) (review via summary); do not use in women of childbearing potential unless no alternative; never stop abruptly — specialist (expert)."],
    aed: ["Carbamazepine / phenytoin", "caution", "Teratogenic risk; continue if needed for seizure control with folic acid 5 mg; specialist (review via summary; folate expert)."],
    iso: ["Isotretinoin", "avoid", "Severe embryopathy (review via summary) — contraindicated; pregnancy test and contraception required."],
    mtx: ["Methotrexate", "avoid", "Teratogenic and abortifacient (review via summary) — contraindicated."],
    lith: ["Lithium", "caution", "Cardiac defects (Ebstein anomaly) (review via summary); specialist — fetal echo, level monitoring."],
    statin: ["Statins", "avoid", "Stop in pregnancy (expert)."],
    met: ["Metformin / insulin", "ok", "Used for diabetes in pregnancy (expert; see dm-pregnancy)."],
    thy: ["Levothyroxine", "ok", "Continue; dose usually rises — check TSH (expert)."],
    alb: ["Albendazole / mebendazole", "caution", "Avoid first trimester; acceptable later if needed (expert)."],
    miso: ["Misoprostol", "avoid", "Causes miscarriage; Möbius syndrome after failed abortion (expert)."],
    ppi: ["Omeprazole / antacids / ranitidine-type", "ok", "Acceptable (expert)."],
    cet: ["Cetirizine / chlorphenamine", "ok", "Acceptable (expert)."],
    sal: ["Salbutamol / inhaled steroids", "ok", "Continue — uncontrolled asthma is the bigger risk (expert)."],
    ssri: ["Sertraline / fluoxetine", "caution", "Often continued; discuss risk of relapse vs small neonatal risks (expert)."],
    tram: ["Tramadol / morphine / codeine", "caution", "Short courses if needed; neonatal withdrawal and respiratory depression near delivery (expert)."]
  };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    pregrx(el, U) {
      el.innerHTML = `<h4>Is this medicine OK in pregnancy? (selected common drugs)</h4>
<div class="row">${sel("d", "Medicine", Object.entries(PREG).map(([k, v]) => [k, v[0]]))}${num("wk", "Weeks of gestation (from LMP)", "e.g. 10")}</div>
<div class="checks">${chk("bf", "Also breastfeeding question")}${chk("already", "Already taken before pregnancy was known")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const d = PREG[v("d")], wk = parseFloat(v("wk"));
        if (v("wk") !== "" && !(wk >= 0 && wk <= 44)) { out.innerHTML = ul(["Check weeks (0–44)."]); return; }
        const tag = { ok: "<b>Generally acceptable</b>", caution: "<b>Use with caution</b>", avoid: "<b>Avoid / contraindicated</b>" }[d[1]];
        L.push(`${d[0]}: ${tag} — ${d[2]}`);
        if (wk >= 0) {
          const conc = wk - 2;
          if (conc < 2) L.push(`About ${wk} weeks from LMP (~${Math.max(0, conc)} week${Math.max(0, conc) === 1 ? "" : "s"} after conception): 'all-or-none' period — exposure usually causes no defect or early loss (review via summary).`);
          else if (conc <= 8) L.push(`About ${wk} weeks from LMP: <b>organogenesis</b> (≈ 3–8 weeks after conception) — the period of greatest structural risk (review via summary).`);
          else L.push(`About ${wk} weeks: after organogenesis — risks are mainly to growth and function (e.g. NSAIDs, ACE inhibitors, tetracyclines) (expert).`);
        }
        if (g("already")) L.push("Exposure before pregnancy was known: most single exposures carry little added risk over the background (~3% major birth defects) — counsel before any decision; do not advise termination for a misperceived risk (AAFP/FDA; background rate expert).");
        L.push("Always weigh the risk of the untreated illness — under-treatment is a common harm (AAFP/FDA).");
        if (g("bf")) L.push("Breastfeeding: most of these drugs are compatible; check the drug monograph (expert; see breastfeeding).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    renaldose(el, U) {
      el.innerHTML = `<h4>Creatinine clearance (Cockcroft–Gault) and dosing flags</h4>
<div class="row">${num("age", "Age (years)", "e.g. 72")}${num("wt", "Weight (kg)", "e.g. 55")}${sel("sex", "Sex", [["m", "Male"], ["f", "Female"]])}${num("cr", "Serum creatinine (µmol/L)", "e.g. 140")}</div>
<div class="checks">${chk("liver", "Cirrhosis / jaundice / low albumin / high INR")}${chk("aki", "Creatinine rising (acute kidney injury)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = v("age"), wt = v("wt"), cr = v("cr"), f = U.$("[data-k=sex]", el).value === "f";
        if ([age, wt, cr].some(isNaN)) { out.innerHTML = ul(["Enter age, weight and creatinine."]); return; }
        if (!(age >= 18 && age <= 110) || !(wt >= 25 && wt <= 250) || !(cr >= 20 && cr <= 2000)) { out.innerHTML = ul(["Check values (adult 18–110 y, weight 25–250 kg, creatinine 20–2000 µmol/L)."]); return; }
        const crcl = ((140 - age) * wt * (f ? 1.04 : 1.23)) / cr;
        const c = Math.round(crcl);
        L.push(`Creatinine clearance ≈ <b>${c} mL/min</b> (Cockcroft–Gault; actual body weight — use ideal weight if obese) (standard formula).`);
        if (g("aki")) L.push("<b>Unstable creatinine</b> — formulas overestimate function in AKI; dose as for low clearance and reassess daily (expert).");
        if (c < 60) L.push("Common adjustments: <b>metformin</b> — reduce at 30–45, stop < 30; <b>nitrofurantoin</b> — avoid < 45 (less effective, toxicity); <b>gabapentin, enoxaparin, gentamicin, co-trimoxazole, aciclovir, digoxin</b> — reduce dose/extend interval; avoid NSAIDs (expert; check the drug monograph).");
        if (c < 30) L.push("CrCl < 30: <b>enoxaparin</b> treatment dose 1 mg/kg once daily; avoid metformin; morphine accumulates — prefer careful low doses or alternatives (expert).");
        if (age >= 80) L.push("Older age: renal drug clearance at 80 years is about half that at 30, even with a 'normal' creatinine (Merck).");
        if (g("liver")) L.push("<b>Liver impairment</b>: reduce or avoid drugs cleared by the liver — opioids, benzodiazepines, sedatives (encephalopathy), NSAIDs (bleeding, kidney), paracetamol max 2–3 g/day; avoid hepatotoxic drugs; low albumin raises free drug levels (Merck metabolism; doses expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    naranjo(el, U) {
      const Q = [
        ["q1", "Previous conclusive reports of this reaction?", 1, 0],
        ["q2", "Did the event appear after the drug was given?", 2, -1],
        ["q3", "Did it improve when the drug was stopped (or antagonist given)?", 1, 0],
        ["q4", "Did it reappear when the drug was given again?", 2, -1],
        ["q5", "Are there alternative causes that could have caused it?", -1, 2],
        ["q6", "Did it reappear with a placebo?", -1, 1],
        ["q7", "Was the drug detected in toxic concentrations?", 1, 0],
        ["q8", "Was it worse with higher dose / better with lower dose?", 1, 0],
        ["q9", "Similar reaction to the same or similar drug before?", 1, 0],
        ["q10", "Confirmed by objective evidence?", 1, 0]
      ];
      el.innerHTML = `<h4>Was it the drug? Naranjo ADR probability scale</h4>
<div class="row">${Q.map(([k, t]) => sel(k, t, [["u", "Don't know"], ["y", "Yes"], ["n", "No"]])).join("")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        let s = 0;
        for (const [k, , y, n] of Q) { const a = U.$(`[data-k=${k}]`, el).value; s += a === "y" ? y : a === "n" ? n : 0; }
        const cat = s >= 9 ? "definite" : s >= 5 ? "probable" : s >= 1 ? "possible" : "doubtful";
        out.innerHTML = ul([`Naranjo score <b>${s}</b> → <b>${cat}</b> adverse drug reaction (≥ 9 definite, 5–8 probable, 1–4 possible, ≤ 0 doubtful) (Naranjo 1981).`,
          "Stop or reduce the suspect drug if the reaction is significant; treat the reaction; record the drug and reaction clearly in the notes and patient card (Merck; record expert).",
          "Report the suspected ADR to the national pharmacovigilance centre — in Bhutan, the Bhutan Food and Drug Authority ADR form (local).",
          "Do not rechallenge after serious reactions (anaphylaxis, SJS/TEN, DRESS, hepatitis) (expert)."]);
      };
      wire(el, go);
    },

    fitnote(el, U) {
      el.innerHTML = `<h4>Medical certificate for work: what to write (DWP fit note principles)</h4>
<div class="row">${sel("st", "Your assessment", [["none", "Condition does not affect fitness for work"], ["may", "May be fit for work with changes"], ["not", "Not fit for work"]])}${num("d", "Days off/adjusted (expected)", "e.g. 5")}</div>
<div class="checks">${chk("phase", "Phased return")}${chk("hours", "Altered hours")}${chk("duties", "Amended duties (no lifting, no driving)")}${chk("adapt", "Workplace adaptation (seat, work from home)")}${chk("back", "Asked to backdate / not examined")}${chk("conf", "Patient asks not to disclose diagnosis")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], st = v("st");
        const d = parseFloat(v("d"));
        if (v("d") !== "" && !(d >= 1 && d <= 365)) { out.innerHTML = ul(["Check days (1–365)."]); return; }
        if (st === "none") L.push("No certificate needed if the condition does not impair fitness for work (DWP).");
        if (st === "may") {
          const a = ["phase", "hours", "duties", "adapt"].filter(g).map(k => ({ phase: "phased return", hours: "altered hours", duties: "amended duties", adapt: "workplace adaptation" }[k]));
          L.push(`'<b>May be fit for work</b>' — recommend ${a.length ? a.join(", ") : "specific adjustments (phased return, altered hours, amended duties, adaptations)"}; describe functional effects, not just the diagnosis (DWP).`);
        }
        if (st === "not") L.push("'<b>Not fit for work</b>' — give the shortest realistic period and review; consider harms of long absence (DWP).");
        if (d > 0) L.push(d > 14 ? `Long period (${d} days): review before it ends; plan return-to-work conversation (DWP: shorter durations where appropriate).` : `Period ${d} days.`);
        if (g("back")) L.push("Certify only what you have assessed; state dates seen — do not backdate or certify without assessment (expert; professional standards).");
        if (g("conf")) L.push("With consent, a general description (e.g. 'medical condition') can be used — confidentiality (expert).");
        L.push("Bhutan: issue on the facility's official medical certificate with registration number, stamp and dates; long leave usually needs a medical board (local).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    mccdcheck(el, U) {
      el.innerHTML = `<h4>Death certificate (MCCD) checker — WHO international form</h4>
<div class="row">${txt("a", "Part 1 (a) — direct cause", "e.g. Aspiration pneumonia")}${txt("b", "(b) due to", "e.g. Intracerebral haemorrhage")}${txt("c", "(c) due to", "e.g. Hypertension")}${txt("dd", "(d) due to", "")}${txt("p2", "Part 2 — contributing", "e.g. Type 2 diabetes")}</div>
<div class="checks">${chk("inj", "Death involved injury, poisoning, violence, or is sudden/unexplained")}${chk("int", "Time intervals entered for each line")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const MODE = /\b(cardiac arrest|cardio-?respiratory arrest|cardiopulmonary arrest|respiratory arrest|multi-?organ failure|asystole|brain death|old age|senility|natural causes)\b/i;
      const ILL = /\b(heart failure|respiratory failure|shock|coma|sepsis|renal failure)\b/i;
      const go = () => {
        const val = k => U.$(`[data-k=${k}]`, el).value.trim(), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const lines = ["a", "b", "c", "dd"].map(val);
        if (!lines[0]) { out.innerHTML = ul(["Enter the direct cause on line (a)."]); return; }
        const last = lines.reduce((m, x, i) => x ? i : m, 0);
        if (lines.slice(0, last).some(x => !x)) L.push("<b>Blank line inside the sequence</b> — use consecutive lines from (a) downwards (WHO handbook via summary).");
        lines.forEach((x, i) => { if (x && MODE.test(x)) L.push(`Line (${"abcd"[i]}) "${esc(x)}" is a <b>mode of dying / ill-defined term</b> — replace with the disease that caused it (WHO handbook via summary).`); });
        lines.forEach((x, i) => { if (x && /,| and |\+|;/i.test(x)) L.push(`Line (${"abcd"[i]}) may contain more than one condition — one condition per line (WHO handbook via summary).`); });
        L.push(`Underlying cause (lowest line used): <b>${esc(lines[last])}</b> — this is the cause used for national statistics; check it started the chain (WHO).`);
        if (MODE.test(lines[last]) || ILL.test(lines[last])) L.push("<b>The underlying cause is ill-defined</b> — the certificate will produce poor statistics; state the disease (WHO).");
        if (val("p2")) L.push(`Part 2 "${esc(val("p2"))}" — contributed but not in the causal chain; never put the start of the sequence in Part 2 (WHO handbook via summary).`);
        if (!g("int")) L.push("Add the approximate interval from onset to death for each line (WHO form).");
        if (g("inj")) L.push("<b>Unnatural or unexplained death</b> — inform police/medico-legal officer; certificate may need post-mortem/inquest first; record external cause and how the injury occurred (expert; see assault-medicolegal).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
