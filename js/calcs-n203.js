/* Calculators for batch N-203 (23 Dec 2026): macalc, facheck, nlutdcalc, semencalc, ihchild.
   Sources as named on each page: StatPearls/UCSF acid–base; EAACI 2023 food allergy; EAU neuro-urology;
   EAU 2025 / WHO 2021 / AUA 2024 male infertility; AAP 2023 inguinal hernia. */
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

    macalc(el, U) {
      build(el, U, "Metabolic acidosis calculator", [["ph", "pH", "e.g. 7.25"], ["co2", "PaCO₂ (mmHg; kPa × 7.5)", "e.g. 28"], ["hco3", "HCO₃ (mmol/L)", "e.g. 14"], ["na", "Sodium (mmol/L)", "e.g. 138"], ["cl", "Chloride (mmol/L)", "e.g. 100"], ["alb", "Albumin (g/L)", "e.g. 30"], ["osm", "Measured osmolality (mOsm/kg), optional", "e.g. 320"], ["glu", "Glucose (mmol/L), optional", "e.g. 6"], ["urea", "Urea (mmol/L), optional", "e.g. 8"]],
        [["etoh", "Ethanol on board"]],
        (v, g) => {
          const ph = v("ph"), c = v("co2"), h = v("hco3"), na = v("na"), cl = v("cl"), al = v("alb"), os = v("osm"), gl = v("glu"), ur = v("urea"), L = [];
          if ((!isNaN(ph) && (ph < 6.5 || ph > 7.8)) || (!isNaN(c) && (c < 5 || c > 150)) || (!isNaN(h) && (h < 1 || h > 60)) || (!isNaN(na) && (na < 90 || na > 200)) || (!isNaN(cl) && (cl < 50 || cl > 150)) || (!isNaN(al) && (al < 5 || al > 60)) || (!isNaN(os) && (os < 200 || os > 500)) || (!isNaN(gl) && (gl < 0.5 || gl > 150)) || (!isNaN(ur) && (ur < 0 || ur > 100))) return null;
          if (isNaN(h)) { L.push("Enter at least HCO₃ (plus pH, PaCO₂, Na, Cl, albumin)."); return L; }
          if (!isNaN(ph)) L.push(ph < 7.35 ? (h < 22 ? "Acidaemia with low HCO₃: metabolic acidosis." : "Acidaemia without low HCO₃: respiratory acidosis primary.") : ph > 7.45 ? "Alkalaemia — not primary metabolic acidosis (check mixed disorder)." : (h < 22 ? "Normal pH with low HCO₃: compensated or mixed disorder." : "pH and HCO₃ normal."));
          const exp = 1.5 * h + 8;
          if (!isNaN(c)) L.push(`Winter's expected PaCO₂ ${(exp - 2).toFixed(0)}–${(exp + 2).toFixed(0)} mmHg; measured ${c}: ${c > exp + 2 ? "<b>additional respiratory acidosis</b>" : c < exp - 2 ? "<b>additional respiratory alkalosis</b>" : "appropriate compensation"}.`);
          if (!isNaN(na) && !isNaN(cl)) {
            const ag = na - (cl + h), cag = isNaN(al) ? ag : ag + 0.25 * (40 - al);
            L.push(`Anion gap ${ag.toFixed(0)}${isNaN(al) ? "" : `; albumin-corrected <b>${cag.toFixed(0)}</b>`} (normal ~8–12).`);
            if (cag > 12) {
              const dr = (cag - 12) / Math.max(24 - h, 0.1);
              L.push(`<b>High anion gap acidosis</b>: lactate, ketones, renal failure, toxins (methanol, ethylene glycol, salicylate).`);
              if (h < 24) L.push(`Delta ratio ${dr.toFixed(1)}: ${dr < 1 ? "coexisting normal-AG acidosis" : dr > 2 ? "coexisting metabolic alkalosis (or chronic respiratory acidosis)" : "pure high-AG acidosis"}.`);
            } else if (h < 22) L.push("<b>Normal anion gap (hyperchloraemic) acidosis</b>: diarrhoea, RTA, saline, ureteric diversion — check urine anion gap.");
          }
          if (!isNaN(os) && !isNaN(na) && !isNaN(gl) && !isNaN(ur)) { const og = os - (2 * na + gl + ur); L.push(`Osmolar gap ${og.toFixed(0)}${og > 10 ? (g("etoh") ? " — partly ethanol; still consider toxic alcohol" : " — <b>&gt; 10: consider toxic alcohol</b>") : ""}.`); }
          if (!isNaN(ph) && ph < 7.1) L.push("pH &lt; 7.1: severe — treat cause urgently; consider bicarbonate if AKI, hyperkalaemia or bicarbonate-loss; dialysis for toxins/renal failure.");
          return L;
        });
    },

    facheck(el, U) {
      build(el, U, "Food allergy assessment helper", [["age", "Age (years)", "e.g. 3"], ["min", "Minutes from food to symptoms", "e.g. 15"]],
        [["skin", "Urticaria / angioedema"], ["gi", "Vomiting / abdominal pain"], ["resp", "Wheeze, stridor, voice change, breathing difficulty"], ["cvs", "Collapse / hypotension / floppy"], ["rep", "Reproducible with same food"], ["test", "Positive SPT/sIgE to that food"], ["tol", "Eats the food regularly without symptoms"], ["asthma", "Asthma"], ["nut", "Peanut / tree nut / sesame"], ["delay", "Delayed repetitive vomiting 1–4 h (FPIES pattern)"]],
        (v, g) => {
          const a = v("age"), m = v("min"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 110)) || (!isNaN(m) && (m < 0 || m > 2880))) return null;
          if (g("tol")) { L.push("Tolerates the food regularly: not allergic to it — continue eating; ignore isolated positive tests."); return L; }
          const sev = g("resp") || g("cvs");
          if (sev) L.push("<b>Anaphylaxis features: IM adrenaline 0.01 mg/kg (max 0.5 mg) for future reactions; prescribe 2 auto-injectors; written plan.</b>");
          if (g("delay")) L.push("Delayed repetitive vomiting: consider FPIES (non-IgE) — SPT/IgE not helpful; ondansetron/fluids acutely; specialist reintroduction.");
          const ige = (!isNaN(m) && m <= 120) && (g("skin") || g("gi") || sev);
          if (ige) {
            L.push(g("test") ? "<b>Typical history + positive test: IgE-mediated food allergy likely — avoid, dietitian, plan.</b>" : "Typical IgE history: arrange SPT/sIgE (component tests, e.g. Ara h 2 for peanut).");
            if (g("test") && !g("rep") && !sev) L.push("Equivocal: oral food challenge in a facility able to treat anaphylaxis.");
          } else if (g("test")) L.push("Positive test without convincing history: sensitisation only — OFC rather than avoidance.");
          if ((g("asthma") || g("nut")) && (ige || sev)) L.push("High-risk (asthma/nut): adrenaline auto-injectors, optimise asthma control.");
          if (!isNaN(a) && a < 1) L.push("Infant: continue/introduce other allergens (egg, peanut) early unless allergic.");
          if (!L.length) L.push("Enter timing and tick symptoms.");
          return L;
        });
    },

    nlutdcalc(el, U) {
      build(el, U, "Neurogenic bladder risk check", [["pdet", "Max storage detrusor pressure (cmH₂O)", "e.g. 45"], ["pvr", "Post-void residual (mL)", "e.g. 250"], ["cap", "Bladder capacity (mL)", "e.g. 300"], ["cr", "Creatinine (µmol/L)", "e.g. 80"]],
        [["hn", "Hydronephrosis / VUR on imaging"], ["dsd", "Detrusor-sphincter dyssynergia"], ["ndo", "Neurogenic detrusor overactivity / urgency incontinence"], ["uti", "Recurrent febrile UTIs"], ["sci", "SCI at/above T6 (dysreflexia risk)"], ["hands", "Unable to self-catheterise (hand function/cognition)"], ["idc", "Long-term indwelling urethral catheter"]],
        (v, g) => {
          const p = v("pdet"), r = v("pvr"), c = v("cap"), cr = v("cr"), L = [];
          if ((!isNaN(p) && (p < 0 || p > 250)) || (!isNaN(r) && (r < 0 || r > 3000)) || (!isNaN(c) && (c < 10 || c > 3000)) || (!isNaN(cr) && (cr < 10 || cr > 2000))) return null;
          const hi = (!isNaN(p) && p > 40) || g("hn") || g("dsd");
          if (hi) L.push("<b>Upper-tract risk (Pdet &gt; 40, DSD or hydronephrosis/VUR): CIC + antimuscarinic/mirabegron; botulinum toxin if refractory; urology review.</b>");
          if (!isNaN(r)) L.push(r > 150 ? "Significant residual: start/continue CIC (4–6×/day, keep volumes &lt; 400–500 mL)." : "Residual acceptable.");
          if (!isNaN(c) && c < 200) L.push("Small capacity: optimise antimuscarinic; consider botox/augmentation.");
          if (g("ndo") && !hi) L.push("Detrusor overactivity: antimuscarinic (watch cognition in elderly) or mirabegron.");
          if (g("hands")) L.push("Cannot self-catheterise: carer CIC, Mitrofanoff, or suprapubic catheter rather than urethral.");
          if (g("idc")) L.push("Indwelling urethral catheter: consider CIC/suprapubic to reduce urethral damage and infection.");
          if (g("uti")) L.push("Recurrent febrile UTI: check emptying, stones, VUR; treat symptomatic infection only.");
          if (g("sci")) L.push("SCI ≥ T6: teach autonomic dysreflexia management (sit up, empty bladder, check bowel).");
          if (!isNaN(cr) && cr > 120) L.push("Raised creatinine: assess for obstruction/high pressure urgently.");
          if (!L.length) L.push("Enter urodynamic/US findings and tick features.");
          L.push("Surveillance: renal US and creatinine at least yearly.");
          return L;
        });
    },

    semencalc(el, U) {
      build(el, U, "Semen analysis vs WHO 2021 lower reference limits", [["vol", "Volume (mL)", "e.g. 2.5"], ["conc", "Concentration (million/mL)", "e.g. 10"], ["prog", "Progressive motility (%)", "e.g. 25"], ["morph", "Normal forms (%)", "e.g. 3"], ["fsh", "FSH (IU/L), optional", "e.g. 15"]],
        [["varico", "Palpable (clinical) varicocele"], ["testo", "Using testosterone/anabolic steroids"], ["small", "Small testes (&lt; 15 mL)"], ["novas", "Vas deferens not palpable"], ["ovres", "Female partner good ovarian reserve"]],
        (v, g) => {
          const vo = v("vol"), c = v("conc"), p = v("prog"), m = v("morph"), f = v("fsh"), L = [];
          if ((!isNaN(vo) && (vo < 0 || vo > 15)) || (!isNaN(c) && (c < 0 || c > 500)) || (!isNaN(p) && (p < 0 || p > 100)) || (!isNaN(m) && (m < 0 || m > 100)) || (!isNaN(f) && (f < 0 || f > 150))) return null;
          if (g("testo")) L.push("<b>Exogenous testosterone/anabolic steroids suppress spermatogenesis — stop; recovery may take 6–12+ months.</b>");
          if (isNaN(c)) { L.push("Enter semen parameters."); return L; }
          const ab = [];
          if (!isNaN(vo) && vo < 1.4) ab.push("low volume (&lt; 1.4 mL)");
          if (c === 0) ab.push("azoospermia"); else if (c < 16) ab.push(`oligozoospermia (${c < 5 ? "severe, " : ""}&lt; 16 M/mL)`);
          if (!isNaN(p) && p < 30) ab.push("asthenozoospermia (&lt; 30% progressive)");
          if (!isNaN(m) && m < 4) ab.push("teratozoospermia (&lt; 4% normal)");
          L.push(ab.length ? `<b>Below WHO 2021 limits:</b> ${ab.join(", ")}. Repeat in 2–3 months to confirm.` : "Within WHO 2021 reference limits (does not guarantee fertility).");
          if (c === 0) {
            if (g("novas") || (!isNaN(vo) && vo < 1.4)) L.push("Azoospermia + low volume/absent vas: obstructive (CBAVD) — CFTR testing, TRUS.");
            else if (!isNaN(f) && f > 10 || g("small")) L.push("<b>Azoospermia with high FSH/small testes: non-obstructive — karyotype, Y-microdeletion; micro-TESE + ICSI.</b>");
            else L.push("Azoospermia: hormones (FSH, LH, testosterone), scrotal exam/US to separate obstructive vs non-obstructive.");
          } else if (c < 5) L.push("Severe oligozoospermia: karyotype; Y-microdeletion if ≤ 1 M/mL with raised FSH; consider sperm freezing.");
          if (g("varico") && ab.length && c > 0) L.push(g("ovres") ? "<b>Clinical varicocele + abnormal semen + good partner ovarian reserve: offer varicocele repair.</b>" : "Varicocele: repair benefit depends on partner age/ovarian reserve — consider ART directly if limited.");
          L.push("Lifestyle: stop smoking, reduce alcohol, weight loss, avoid heat.");
          return L;
        });
    },

    ihchild(el, U) {
      build(el, U, "Paediatric inguinal hernia: timing and urgency", [["age", "Corrected age (weeks; negative if still preterm)", "e.g. 6"], ["ga", "Gestation at birth (weeks)", "e.g. 30"]],
        [["irr", "Irreducible / tender lump"], ["strang", "Vomiting, red skin, abdominal distension, unwell"], ["nicu", "Still in NICU"], ["epis", "Previous incarceration episode"], ["girl", "Girl (ovary may be in sac)"], ["trans", "Transilluminates, not reducible, no bowel sounds (hydrocele?)"], ["remote", "Lives far from surgical care"]],
        (v, g) => {
          const a = v("age"), ga = v("ga"), L = [];
          if ((!isNaN(a) && (a < -20 || a > 1000)) || (!isNaN(ga) && (ga < 22 || ga > 44))) return null;
          if (g("strang")) { L.push("<b>Strangulation suspected: emergency surgery (resuscitate, NBM, analgesia).</b>"); return L; }
          if (g("irr")) L.push("<b>Incarcerated: analgesia/sedation, attempt taxis by experienced clinician; repair within 24–48 h; emergency surgery if reduction fails.</b>");
          if (g("trans") && !g("irr")) L.push("Possible hydrocele: observe to 1–2 years unless fluctuating (communicating) or hernia present.");
          if (!g("irr") && !g("trans")) {
            if (g("nicu") && !isNaN(ga) && ga < 37) L.push(g("epis") ? "Preterm in NICU with incarceration episode: repair before discharge." : "Preterm in NICU, reducible: consider repair after NICU discharge (AAP, moderate evidence) with clear safety-net.");
            else if (!isNaN(a) && a < 26) L.push("<b>Infant &lt; 6 months: high incarceration risk — prompt elective repair (within ~2 weeks).</b>");
            else L.push("Elective herniotomy soon (hernias do not resolve).");
            if (g("remote")) L.push("Remote from surgical care: favour earlier repair.");
          }
          if (g("girl")) L.push("Girl: irreducible ovary needs urgent repair; bilateral hernias — consider androgen insensitivity (karyotype/check gonads).");
          if (!isNaN(ga) && ga < 37 && !isNaN(a) && a < 8) L.push("Ex-preterm &lt; 60 weeks PMA: overnight apnoea monitoring after anaesthesia.");
          if (!L.length) L.push("Enter age and tick findings.");
          return L;
        });
    }
  });
})();
