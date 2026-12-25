/* Calculators for batch N-218 (23 Dec 2026): aurcalc, paccalc, ehcalc, insulincalc, rsvcalc.
   Sources as named on each page: Cochrane AUR; WHO abortion care 2022; RCOG/BSGE GTG 67; ADA-derived insulin titration; ACIP 2024 RSV. */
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

    aurcalc(el, U) {
      build(el, U, "Urinary retention assessment", [["vol", "Bladder scan / drained volume (mL)", "e.g. 900"], ["cr", "Creatinine (µmol/L)", "e.g. 120"], ["uo", "Urine output after catheter (mL/h)", "e.g. 250"]],
        [["pain", "Painful (acute)"], ["neuro", "Saddle anaesthesia / leg weakness / back pain"], ["drugs", "Anticholinergic / opioid / decongestant"], ["const", "Constipation"], ["uti", "UTI / fever"], ["clot", "Haematuria with clots"], ["female", "Female patient"]],
        (v, g) => {
          const vol = v("vol"), cr = v("cr"), uo = v("uo"), L = [];
          if ((!isNaN(vol) && (vol < 0 || vol > 6000)) || (!isNaN(cr) && (cr < 20 || cr > 3000)) || (!isNaN(uo) && (uo < 0 || uo > 3000))) return null;
          if (g("neuro")) L.push("<b>Red flags: emergency MRI spine — cauda equina / cord compression.</b>");
          if (!isNaN(vol)) {
            if (vol < 300) L.push("Volume &lt; 300 mL: retention unlikely — reconsider (anuria/AKI?).");
            else L.push(`Retention ${vol} mL${vol > 800 && !g("pain") ? " — <b>painless high volume: chronic retention</b>" : ""}: catheterise.`);
          }
          if (!isNaN(cr) && cr > 120 && !isNaN(vol) && vol > 800) L.push("<b>High-pressure chronic retention with renal impairment: admit, monitor diuresis and U&E, urology.</b>");
          if (!isNaN(uo) && uo > 200) L.push("<b>Post-obstructive diuresis (&gt; 200 mL/h): IV/oral fluid replacement, hourly output, electrolytes.</b>");
          if (g("clot")) L.push("Clot retention: 3-way catheter + bladder irrigation, urology.");
          const pre = [g("drugs") && "stop offending drugs", g("const") && "treat constipation", g("uti") && "treat UTI"].filter(Boolean);
          if (pre.length) L.push("Precipitants: " + pre.join(", ") + ".");
          if (g("female")) L.push("Female: look for pelvic mass, prolapse, neurological cause; refer urology/gynaecology.");
          else if (!isNaN(vol) && vol >= 300) L.push("Start tamsulosin 400 µg; TWOC after 2–3 days (alpha-blocker improves success).");
          if (!L.length) L.push("Enter bladder volume or tick features.");
          return L;
        });
    },

    paccalc(el, U) {
      build(el, U, "Post-abortion care triage", [["ga", "Gestation / uterine size (weeks)", "e.g. 9"], ["sbp", "Systolic BP (mmHg)", "e.g. 100"], ["hr", "Heart rate (/min)", "e.g. 96"], ["temp", "Temperature (°C)", "e.g. 37.2"]],
        [["heavy", "Heavy bleeding (soaking pads)"], ["os", "Open os / products in canal"], ["foul", "Foul discharge / uterine tenderness"], ["perit", "Peritonism / bowel symptoms (perforation?)"], ["rhneg", "Rh-negative"], ["empty", "Ultrasound: empty uterus, no IUP ever confirmed"]],
        (v, g) => {
          const ga = v("ga"), s = v("sbp"), h = v("hr"), t = v("temp"), L = [];
          if ((!isNaN(ga) && (ga < 3 || ga > 28)) || (!isNaN(s) && (s < 40 || s > 250)) || (!isNaN(h) && (h < 30 || h > 220)) || (!isNaN(t) && (t < 33 || t > 43))) return null;
          const shock = (!isNaN(s) && s < 90) || (!isNaN(h) && h > 120);
          const sepsis = g("foul") || (!isNaN(t) && t >= 38);
          if (g("empty")) L.push("<b>Exclude ectopic pregnancy (hCG, ultrasound, gynae review).</b>");
          if (shock) L.push("<b>Shock: 2 large IV lines, fluids/blood, oxytocin, urgent evacuation.</b>");
          if (g("os") && shock) L.push("Remove products from cervical canal with sponge forceps (vasovagal/bleeding).");
          if (sepsis) L.push("<b>Septic abortion: cultures, broad-spectrum IV antibiotics (e.g. ceftriaxone + metronidazole ± doxycycline), evacuate after antibiotics started.</b>");
          if (g("perit")) L.push("<b>Suspected uterine perforation/bowel injury: surgical review, laparotomy/laparoscopy.</b>");
          if (!shock && !sepsis && !g("perit") && !g("empty") && (g("os") || g("heavy"))) {
            if (!isNaN(ga) && ga >= 13) L.push("Uterine size ≥ 13 weeks: specialist care (misoprostol regimens/D&E).");
            else L.push("Incomplete abortion &lt; 13 weeks: misoprostol 600 µg oral or 400 µg sublingual, or vacuum aspiration.");
          }
          if (g("heavy") && !shock) L.push("Heavy bleeding: oxytocin/misoprostol, check Hb.");
          if (g("rhneg")) L.push(isNaN(ga) ? "Rh-negative: enter the weeks. Anti-D is advised from 12 weeks (WHO 2022, NICE 2025)." : ga < 12 ? "Rh-negative, under 12 weeks: anti-D not advised (WHO 2022 and NICE 2025 for abortion; NICE June 2026 for miscarriage). The older BSH 2014 guideline gives 250 IU." : "Rh-negative, 12 weeks or more: give anti-D within 72 h (at least 250 IU before 20 weeks).");
          L.push("Offer contraception (including immediate IUD/implant), analgesia, counselling; screen for violence.");
          return L;
        });
    },

    ehcalc(el, U) {
      build(el, U, "Endometrial hyperplasia management", [["et", "Endometrial thickness (mm)", "e.g. 7"], ["mo", "Months on treatment", "e.g. 6"], ["neg", "Consecutive negative biopsies", "e.g. 1"]],
        [["pmb", "Postmenopausal bleeding"], ["biopsy", "Biopsy done"], ["nonatyp", "Hyperplasia without atypia"], ["atyp", "Atypical hyperplasia"], ["fert", "Wants to preserve fertility"], ["unfit", "Unfit for surgery"], ["regress", "Regression on latest biopsy"], ["tamox", "On tamoxifen / unopposed oestrogen"]],
        (v, g) => {
          const et = v("et"), mo = v("mo"), n = v("neg"), L = [];
          if ((!isNaN(et) && (et < 0 || et > 60)) || (!isNaN(mo) && (mo < 0 || mo > 240)) || (!isNaN(n) && (n < 0 || n > 20))) return null;
          if (g("pmb") && !g("biopsy")) L.push(!isNaN(et) && et <= 4 ? "PMB, endometrium ≤ 4 mm: low risk — biopsy if bleeding persists/recurs." : "<b>PMB with endometrium &gt; 4 mm (or unknown): endometrial biopsy/hysteroscopy.</b>");
          if (g("tamox")) L.push("Review unopposed oestrogen/tamoxifen with prescriber.");
          if (g("atyp")) {
            if (g("fert") || g("unfit")) L.push("<b>Atypia, fertility-sparing/unfit: LNG-IUS first line (oral progestogen second), biopsy every 3 months; hysterectomy when childbearing complete.</b>");
            else L.push("<b>Atypical hyperplasia: total hysterectomy (laparoscopic) ± BSO — not endometrial ablation.</b>");
          } else if (g("nonatyp")) {
            L.push("Without atypia: LNG-IUS first line (or continuous oral progestogen) for ≥ 6 months; address obesity.");
            if (!isNaN(mo) && mo >= 12 && !g("regress")) L.push("<b>No regression at 12 months: offer hysterectomy.</b>");
            if (!isNaN(n)) L.push(n >= 2 ? "2 consecutive negative 6-monthly biopsies: reduce surveillance; keep LNG-IUS for 5 years." : "Continue biopsy every 6 months until 2 consecutive negatives.");
          }
          if (!L.length) L.push("Tick histology result or bleeding features.");
          return L;
        });
    },

    insulincalc(el, U) {
      build(el, U, "Basal insulin start and titration", [["wt", "Weight (kg)", "e.g. 70"], ["dose", "Current basal dose (units/day; 0 if starting)", "e.g. 0"], ["fpg", "Mean fasting glucose (mmol/L)", "e.g. 9.5"]],
        [["hypo", "Hypoglycaemia in past week"], ["frail", "Older/frail or CKD (cautious)"], ["a1chigh", "HbA1c above target despite fasting at target"]],
        (v, g) => {
          const w = v("wt"), d = v("dose"), f = v("fpg"), L = [];
          if ((!isNaN(w) && (w < 25 || w > 300)) || (!isNaN(d) && (d < 0 || d > 400)) || (!isNaN(f) && (f < 1 || f > 40))) return null;
          if (isNaN(d)) return ["Enter current basal dose (0 if starting) and weight."];
          if (d === 0) {
            if (isNaN(w)) L.push("Start 10 units basal (NPH at bedtime or analogue once daily).");
            else { const lo = Math.round(w * 0.1), hi = Math.round(w * (g("frail") ? 0.1 : 0.2)); L.push(`Start basal: 10 units or ${lo}${hi > lo ? "–" + hi : ""} units/day (0.1–0.2 units/kg${g("frail") ? ", use lower end" : ""}).`); }
            L.push("Titrate +2 units every 3 days to fasting target (individualised, e.g. 4.4–7.2 mmol/L). Continue metformin.");
            return L;
          }
          if (g("hypo") || (!isNaN(f) && f < 4)) { const nd = Math.round(d * 0.85); L.push(`<b>Hypoglycaemia: reduce by 10–20% → about ${nd} units.</b>`); }
          else if (!isNaN(f) && f > 7.2) L.push(`Fasting above target: increase to ${d + 2} units, review in 3 days.`);
          else if (!isNaN(f)) L.push("Fasting at target: keep dose.");
          if (!isNaN(w)) { const pk = d / w; L.push(`Basal ${pk.toFixed(2)} units/kg/day.${pk > 0.5 ? " <b>&gt; 0.5 units/kg: overbasalisation — add prandial insulin (4 units or 10% of basal at largest meal), premix, or GLP-1 RA rather than more basal.</b>" : ""}`); }
          if (g("a1chigh")) L.push("Fasting at target but HbA1c high: post-prandial excursions — intensify with prandial insulin/premix/GLP-1 RA.");
          return L;
        });
    },

    rsvcalc(el, U) {
      build(el, U, "RSV vaccine eligibility (ACIP 2024)", [["age", "Age (years)", "e.g. 68"], ["gest", "Weeks of pregnancy (if pregnant)", "e.g. 34"]],
        [["lung", "Chronic lung disease (COPD/asthma)"], ["cvd", "Heart failure / CAD"], ["dm", "Diabetes with complications"], ["ckd", "Advanced CKD"], ["immuno", "Immunocompromised"], ["ltc", "Care home resident"], ["frail", "Frailty"], ["prior", "Already had RSV vaccine"]],
        (v, g) => {
          const a = v("age"), gw = v("gest"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 120)) || (!isNaN(gw) && (gw < 1 || gw > 42))) return null;
          if (!isNaN(gw)) { L.push(gw >= 32 && gw <= 36 ? "<b>Pregnant 32–36 weeks: maternal RSVpreF (Abrysvo) eligible to protect infant (or infant nirsevimab).</b>" : "Pregnant: maternal RSV vaccine is given at 32–36 weeks."); }
          if (isNaN(a)) { if (!L.length) L.push("Enter age."); return L; }
          if (g("prior")) { L.push("Already vaccinated: not currently repeated (single dose)."); return L; }
          const risk = ["lung", "cvd", "dm", "ckd", "immuno", "ltc", "frail"].some(g);
          if (a >= 75) L.push("<b>Age ≥ 75: recommended — single dose RSV vaccine, ideally before RSV season.</b>");
          else if (a >= 60) L.push(risk ? "<b>Age 60–74 with increased risk: recommended — single dose.</b>" : "Age 60–74 without risk factors: not routinely recommended.");
          else if (a >= 18) L.push("Under 60: not routinely recommended (some products licensed for high-risk 50–59; follow national policy).");
          else L.push("Children: infant protection via nirsevimab/maternal vaccine.");
          return L;
        });
    }
  });
})();
