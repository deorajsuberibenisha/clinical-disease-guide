/* N-277 calculators: prenatalcalc, vasacalc, macrocalc, anhcalc, scrotumcalc. Sources on each page (ACOG PB 226, SMFM/RCOG vasa praevia, ACOG PB 216/NICE NG207, UTD 2014 consensus, TWIST score). */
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
    prenatalcalc(el, U) {
      build(el, U, "Prenatal screening helper", [["ga", "Gestational age (weeks)", "e.g. 12"], ["nt", "Nuchal translucency (mm; 0 if not measured)", "e.g. 2.1"], ["age", "Maternal age (years)", "e.g. 36"]], [["cfhigh", "cfDNA high-risk result"], ["cfnr", "cfDNA no result / low fetal fraction"], ["comb", "Combined/quad screen high-risk (e.g. ≥ 1 in 150)"], ["anom", "Structural anomaly on ultrasound"], ["soft", "Isolated soft marker only (EIF, choroid plexus cyst, mild pyelectasis)"], ["rhneg", "RhD-negative"]], (v, g) => {
        const ga = v("ga"), nt = v("nt"), a = v("age"), L = [];
        if (!n(ga) || ga < 4 || ga > 42 || !n(nt) || nt < 0 || nt > 15 || !n(a) || a < 12 || a > 60) return null;
        if (ga < 10) L.push("Before 10 weeks: counsel on options; cfDNA from ~10 weeks, combined test at 11+0–13+6.");
        else if (ga <= 13.9) L.push("Window for combined test (NT + PAPP-A + β-hCG) or cfDNA.");
        else if (ga <= 22) L.push("Late for combined test: cfDNA or quadruple test (15–22 weeks); anomaly scan at 18–22 weeks.");
        else L.push("After 22 weeks: screening options limited — detailed scan; diagnostic test if anomaly.");
        if (nt >= 3.5) L.push("NT " + nt + " mm (≥ 3.5): offer CVS/amniocentesis with microarray and fetal echocardiography, even if cfDNA low-risk.");
        if (g("cfhigh") || g("comb")) L.push("High-risk screen: offer diagnostic testing (CVS 11–14 wk or amniocentesis ≥ 15 wk) BEFORE any irreversible decision; genetic counselling.");
        if (g("cfnr")) L.push("cfDNA no result: associated with higher aneuploidy risk — counsel; offer repeat cfDNA, ultrasound and diagnostic testing.");
        if (g("anom")) L.push("Structural anomaly: diagnostic testing with chromosomal microarray; fetal medicine referral.");
        if (g("soft") && !g("anom") && !g("cfhigh") && !g("comb")) L.push("Isolated soft marker with low-risk screen: low significance — reassure; follow local pathway.");
        if (a >= 35) L.push("Age " + a + ": higher prior risk — all options apply (screening offered to all ages).");
        if (g("rhneg")) L.push("RhD-negative: anti-D after invasive procedure.");
        return L;
      });
    },
    vasacalc(el, U) {
      build(el, U, "Vasa praevia plan", [["ga", "Gestational age (weeks)", "e.g. 30"], ["cl", "Cervical length (mm; 0 if not measured)", "e.g. 30"]], [["conf", "Vasa praevia confirmed on TVS colour Doppler"], ["risk", "Risk factor: low-lying placenta, velamentous cord, succenturiate lobe, IVF, twins"], ["bleed", "Vaginal bleeding"], ["contr", "Contractions / ruptured membranes"], ["fetal", "Fetal bradycardia or sinusoidal CTG"]], (v, g) => {
        const ga = v("ga"), cl = v("cl"), L = [];
        if (!n(ga) || ga < 12 || ga > 42 || !n(cl) || cl < 0 || cl > 70) return null;
        if ((g("bleed") || g("contr")) && g("fetal")) { L.push("EMERGENCY: possible ruptured vasa praevia — category 1 caesarean NOW; neonatal team with O-negative blood for transfusion; do not delay for Apt/Kleihauer test."); return L; }
        if (!g("conf")) { L.push(g("risk") ? "Risk factors present: transvaginal colour Doppler of the lower segment/os (at anomaly scan, confirm ~30–32 wk)." : "No vasa praevia identified — routine care."); return L; }
        L.push("Confirmed vasa praevia: no digital examinations, never amniotomy; counsel on emergency signs (bleeding, membrane rupture, contractions).");
        if (ga < 34) L.push("Antenatal corticosteroids around 28–32 weeks (if not given)" + (ga >= 30 ? "; consider inpatient admission from ~30–34 weeks" : "") + ".");
        if (cl > 0 && cl < 25) L.push("Short cervix (" + cl + " mm): earlier admission advised.");
        if (g("bleed") || g("contr")) L.push("Bleeding/contractions: admit, steroids, plan urgent caesarean.");
        L.push("Plan caesarean before labour at 34–36 weeks (SMFM) / 34–37 weeks (RCOG)" + (ga >= 34 ? " — now due." : "."));
        return L;
      });
    },
    macrocalc(el, U) {
      build(el, U, "Suspected macrosomia plan", [["efw", "Estimated fetal weight (g)", "e.g. 4300"], ["ga", "Gestational age (weeks)", "e.g. 38"]], [["dm", "Diabetes (pre-existing or gestational)"], ["prevsd", "Previous shoulder dystocia"], ["obese", "Maternal BMI ≥ 30"], ["ogtt", "GDM excluded by OGTT"]], (v, g) => {
        const e = v("efw"), ga = v("ga"), L = [];
        if (!n(e) || e < 500 || e > 7000 || !n(ga) || ga < 24 || ga > 43) return null;
        L.push("EFW " + e + " g (ultrasound error ±10–15%" + (g("obese") ? "; less accurate with obesity" : "") + ").");
        if (!g("dm") && !g("ogtt")) L.push("Diabetes not excluded: OGTT.");
        const csThr = g("dm") ? 4500 : 5000;
        if (e >= csThr) L.push("EFW ≥ " + csThr + " g" + (g("dm") ? " with diabetes" : "") + ": offer elective caesarean (ACOG) to reduce brachial plexus injury.");
        else if (e >= 4000) {
          L.push(g("dm") ? "Diabetes: plan delivery 37+0–38+6 weeks (NICE); optimise glucose." : "Discuss induction from 38–39 weeks (reduces shoulder dystocia/fractures; may increase perineal tears) vs expectant management vs caesarean.");
        } else L.push("EFW < 4000 g: not macrosomic — routine care.");
        if (g("prevsd")) L.push("Previous shoulder dystocia: discuss elective caesarean.");
        if (e >= 4000) L.push("Labour: senior staff, shoulder dystocia drill readiness (McRoberts, suprapubic pressure), avoid mid-cavity instrumental delivery, active third stage (PPH). Neonatal glucose monitoring" + (g("dm") ? " (infant of diabetic mother)." : "."));
        return L;
      });
    },
    anhcalc(el, U) {
      build(el, U, "Urinary tract dilation (UTD) helper", [["aprpd", "APRPD (mm)", "e.g. 12"], ["ga", "Gestational age at scan (weeks; 0 if postnatal)", "e.g. 0"], ["days", "Baby's age at scan (days; 0 if antenatal)", "e.g. 10"]], [["calyx", "Calyceal dilation (central/peripheral)"], ["paren", "Parenchymal thinning/echogenicity/cysts"], ["ureter", "Dilated ureter"], ["bladder", "Abnormal bladder (thick wall, ureterocele, dilated urethra)"], ["bilat", "Bilateral"], ["boy", "Male"], ["oligo", "Oligohydramnios"], ["solitary", "Solitary kidney"]], (v, g) => {
        const ap = v("aprpd"), ga = v("ga"), d = v("days"), L = [];
        if (!n(ap) || ap < 0 || ap > 80 || !n(ga) || ga < 0 || ga > 42 || !n(d) || d < 0 || d > 3650) return null;
        if (g("boy") && g("bilat") && (g("bladder") || g("oligo"))) L.push("SUSPECTED POSTERIOR URETHRAL VALVES: postnatal catheter, US within 24–48 h, urgent paediatric urology and VCUG.");
        if (ga > 0) {
          const thr = ga >= 32 ? 7 : 4;
          L.push("Antenatal APRPD " + ap + " mm at " + ga + " wk: " + (ap >= thr ? "ABNORMAL (≥ " + thr + " mm) — " + (ap >= (ga >= 32 ? 10 : 7) || g("calyx") || g("paren") || g("ureter") || g("bladder") ? "UTD A2–3 (increased risk): repeat scan, postnatal plan." : "UTD A1 (low risk): repeat at ≥ 32 weeks; postnatal US if persists.") : "normal range."));
          L.push((g("bilat") || g("solitary") || g("oligo")) ? "Postnatal US within 48 h." : "Postnatal US after 48 h and before 4 weeks.");
        } else {
          if (d < 2) L.push("Scan in first 48 h underestimates dilation (unless urgent indication) — repeat after 48 h.");
          const p3 = g("paren") || g("bladder"), p2 = !p3 && (ap >= 15 || g("ureter") || (g("calyx") && ap >= 10));
          const pc = p3 ? "P3 (high risk)" : p2 ? "P2 (intermediate)" : ap >= 10 || g("calyx") ? "P1 (low risk)" : "normal (< 10 mm, no other findings)";
          L.push("Postnatal UTD " + pc + ".");
          L.push(p3 ? "P3: repeat US 1 month, VCUG, MAG3 renogram, paediatric urology/nephrology; consider antibiotic prophylaxis." : p2 ? "P2: repeat US 1–3 months; consider VCUG (esp. ureteric dilation); MAG3 if obstruction suspected; consider prophylaxis." : pc.indexOf("P1") === 0 ? "P1: repeat US 1–6 months." : "No follow-up imaging needed if normal on two scans.");
        }
        L.push("Teach parents: urine test for any unexplained fever.");
        return L;
      });
    },
    scrotumcalc(el, U) {
      build(el, U, "TWIST score (acute scrotum)", [["age", "Age (years)", "e.g. 13"], ["hrs", "Hours since pain onset", "e.g. 3"]], [["swell", "Testicular swelling (2)"], ["hard", "Hard testis (2)"], ["crem", "Absent cremasteric reflex (1)"], ["nv", "Nausea/vomiting (1)"], ["high", "High-riding testis (1)"], ["blue", "Blue dot / upper-pole focal tenderness"], ["fever", "Fever, dysuria, pyuria"], ["oedema", "Painless red swelling extending to groin/perineum, normal testes"], ["purpura", "Leg/buttock purpura or arthralgia"]], (v, g) => {
        const a = v("age"), h = v("hrs"), L = [];
        if (!n(a) || a < 0 || a > 25 || !n(h) || h < 0 || h > 720) return null;
        const s = (g("swell") ? 2 : 0) + (g("hard") ? 2 : 0) + (g("crem") ? 1 : 0) + (g("nv") ? 1 : 0) + (g("high") ? 1 : 0);
        L.push("TWIST = " + s + "/7 → " + (s >= 5 ? "HIGH risk of testicular torsion — immediate surgical exploration (no imaging delay)." : s >= 3 ? "INTERMEDIATE — urgent Doppler ultrasound only if immediately available, else explore." : "LOW risk — consider other diagnoses (still examine carefully)."));
        if (s >= 3) L.push(h <= 6 ? "Within 6 h (" + h + " h): high salvage — theatre now; manual detorsion (outward 'open book') only as temporising." : "Over 6 h (" + h + " h): salvage falling — still explore urgently.");
        if (a < 0.1) L.push("Neonate: perinatal torsion — urgent paediatric urology.");
        if (s < 5) {
          if (g("blue")) L.push("Torsed appendix testis likely: analgesia (NSAID), rest, scrotal support; resolves 1–2 weeks (confirm torsion excluded).");
          if (g("fever")) L.push("Epididymo-orchitis features: urine culture, antibiotics; renal US in young boys; STI tests if sexually active.");
          if (g("oedema")) L.push("Idiopathic scrotal oedema pattern: reassurance, antihistamine/analgesia.");
          if (g("purpura")) L.push("IgA vasculitis (HSP) scrotal involvement: supportive; check urine/BP.");
        }
        return L;
      });
    }
  });
})();
