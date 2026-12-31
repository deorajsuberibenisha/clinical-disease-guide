/* N-397 calculators: sheecalc, tttscalc, aiscalc, ipcalc, sctcalc */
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
    sheecalc(el, U) {
      build(el, U, "Sheehan syndrome check", [["cort", "9 am cortisol (nmol/L)", "e.g. 120"], ["ft4", "Free T4 (pmol/L)", "e.g. 8"], ["tsh", "TSH (mIU/L)", "e.g. 2"], ["na", "Sodium (mmol/L)", "e.g. 130"]], [["pph", "Severe postpartum haemorrhage"], ["lact", "Failure of lactation"], ["mens", "Periods did not return"], ["unwell", "Hypotension, vomiting or confusion now"]], (v, g) => {
        const c = v("cort"), f = v("ft4"), t = v("tsh"), na = v("na"), L = [];
        if (!n(c) || c < 0 || c > 2000 || !n(f) || f < 0 || f > 100 || !n(t) || t < 0 || t > 200 || !n(na) || na < 100 || na > 180) return null;
        if (g("unwell")) L.push("Unwell: treat as adrenal crisis — IV hydrocortisone 100 mg now, IV fluids with glucose; take cortisol first if possible.");
        const ai = c < 100, maybe = c >= 100 && c < 400;
        L.push("Cortisol " + c + ": " + (ai ? "adrenal insufficiency very likely." : maybe ? "indeterminate — dynamic test (specialist)." : "adrenal insufficiency unlikely."));
        const central = f < 12 && t < 10;
        if (f < 12) L.push("Free T4 " + f + " with TSH " + t + ": " + (central ? "central hypothyroidism (TSH inappropriately normal/low)." : "primary hypothyroidism pattern — reconsider diagnosis."));
        if (na < 135) L.push("Sodium " + na + ": hyponatraemia — cortisol and thyroid deficiency contribute.");
        if ((ai || maybe) && f < 12) L.push("Start hydrocortisone FIRST, then thyroxine after a few days.");
        else if (ai) L.push("Start hydrocortisone (~15–25 mg/day divided); sick-day rules and emergency injection.");
        else if (f < 12) L.push("Confirm cortisol normal before starting thyroxine.");
        if (g("pph") && (g("lact") || g("mens"))) L.push("History fits Sheehan syndrome: prolactin, FSH/LH, oestradiol, IGF-1, pituitary MRI; endocrine referral.");
        return L;
      });
    },
    tttscalc(el, U) {
      build(el, U, "TTTS staging (Quintero)", [["ga", "Gestation (weeks)", "e.g. 19"], ["rec", "Recipient deepest pocket (cm)", "e.g. 9"], ["don", "Donor deepest pocket (cm)", "e.g. 1.5"]], [["mono", "Monochorionic confirmed"], ["bladder", "Donor bladder not visible"], ["doppler", "Abnormal Doppler (AREDF, reversed DV a-wave, pulsatile UV)"], ["hydrops", "Hydrops in either twin"], ["demise", "Death of one or both twins"]], (v, g) => {
        const ga = v("ga"), r = v("rec"), d = v("don"), L = [];
        if (!n(ga) || ga < 10 || ga > 42 || !n(r) || r < 0 || r > 30 || !n(d) || d < 0 || d > 30) return null;
        if (!g("mono")) { L.push("Confirm chorionicity — TTTS occurs only in monochorionic twins."); return L; }
        const polyCut = ga >= 20 ? 10 : 8, crit = r >= 8 && d <= 2;
        if (!crit && !g("demise")) { L.push("Recipient " + r + " cm / donor " + d + " cm: TTTS criteria not met (≥ 8 cm and ≤ 2 cm). Continue 2-weekly scans" + (r >= 6 || d <= 3 ? "; borderline — rescan within 1 week." : ".")); return L; }
        const stage = g("demise") ? "V" : g("hydrops") ? "IV" : g("doppler") ? "III" : g("bladder") ? "II" : "I";
        L.push("Quintero stage " + stage + (r < polyCut && ga >= 20 ? " (note: some European criteria use ≥ 10 cm after 20 weeks)" : "") + ".");
        if (stage === "V") L.push("Fetal death: fetal medicine — co-twin assessment (MCA Doppler, later MRI).");
        else if (stage === "I") L.push("Stage I: weekly surveillance at fetal medicine centre; laser if progressing (centre policy).");
        else if (ga >= 16 && ga <= 26) L.push("Stage " + stage + " at " + ga + " weeks: urgent referral for fetoscopic laser.");
        else L.push("Stage " + stage + " at " + ga + " weeks (outside usual laser window): fetal medicine — amnioreduction/delivery planning; steroids if preterm birth likely.");
        return L;
      });
    },
    aiscalc(el, U) {
      build(el, U, "Androgen insensitivity work-up", [["age", "Age (years)", "e.g. 15"]], [["hernia", "Gonad in hernia/labial swelling"], ["amen", "Primary amenorrhoea"], ["breast", "Normal breast development"], ["hair", "Sparse pubic/axillary hair"], ["uterus", "No uterus on scan"], ["xy", "46,XY karyotype"], ["amb", "Ambiguous genitalia"], ["gonads", "Gonads still in place"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 100) return null;
        if (!g("xy")) {
          if (g("hernia") || (g("amen") && g("uterus")) || g("amb")) L.push("Send karyotype; testosterone, LH, AMH; pelvic ultrasound.");
          else L.push("Select the findings present.");
          if (g("amen") && g("uterus") && !g("hair")) L.push("Normal pubic hair with no uterus suggests MRKH (46,XX) — karyotype confirms.");
          return L;
        }
        if (g("amb")) L.push("46,XY with ambiguous genitalia: possible PAIS — DSD team; avoid early irreversible surgery.");
        else L.push("46,XY with female phenotype" + (g("hair") ? " and sparse hair" : "") + ": CAIS likely — AR gene test, DSD team, psychology.");
        if (g("gonads")) L.push(a < 16 ? "Age " + a + ": usually keep gonads until after puberty (natural feminisation); discuss in late adolescence." : "Age " + a + ": discuss gonadectomy vs annual surveillance (small tumour risk).");
        else L.push("No gonads: oestrogen replacement; bone density.");
        L.push("Genetic counselling for mother and sisters.");
        return L;
      });
    },
    ipcalc(el, U) {
      build(el, U, "Incontinentia pigmenti plan", [["age", "Age (months)", "e.g. 1"], ["eos", "Eosinophils (×10⁹/L)", "e.g. 3"]], [["linear", "Lesions follow Blaschko lines"], ["ves", "Vesicles/pustules"], ["wart", "Warty streaks"], ["pig", "Swirled hyperpigmentation"], ["female", "Female"], ["sz", "Seizures"], ["eyeexam", "Retinal exam already done (normal)"]], (v, g) => {
        const a = v("age"), e = v("eos"), L = [];
        if (!n(a) || a < 0 || a > 900 || !n(e) || e < 0 || e > 100) return null;
        if (!g("linear")) { L.push(g("ves") ? "Non-linear vesicles: consider HSV, impetigo, epidermolysis bullosa." : "Select the features present."); return L; }
        const stage = g("ves") ? "1 (vesicular)" : g("wart") ? "2 (verrucous)" : g("pig") ? "3 (hyperpigmented)" : "4 (atrophic) or other mosaic disorder";
        L.push("Blaschko-linear lesions, stage " + stage + (e > 1 ? ", eosinophilia " + e : "") + ": IP likely" + (g("female") ? "" : " (rare in males — mosaic/Klinefelter)") + " — IKBKG test.");
        if (g("ves") && a < 2) L.push("Neonate with vesicles: HSV PCR and aciclovir until herpes excluded.");
        L.push(g("eyeexam") ? (a < 12 ? "Repeat retinal exams frequently in the first year (e.g. monthly–3-monthly), then regularly." : "Retinal exams at least yearly; urgent if squint or vision change.") : "URGENT dilated retinal exam (neovascularisation → laser).");
        if (g("sz")) L.push("Seizures: EEG, brain MRI, neurology.");
        return L;
      });
    },
    sctcalc(el, U) {
      build(el, U, "Sacrococcygeal teratoma", [["age", "Age (days; 0 if antenatal)", "e.g. 2"], ["afp", "AFP (ng/mL; 0 if not done)", "e.g. 50000"], ["mon", "Months since resection (0 if not operated)", "e.g. 0"]], [["hydrops", "Fetal hydrops / heart failure"], ["bleed", "Bleeding or rupture of tumour"], ["internal", "Mostly internal / presacral (Altman III–IV)"], ["coccyx", "Coccyx removed at surgery"], ["rise", "AFP rising on follow-up"]], (v, g) => {
        const a = v("age"), f = v("afp"), m = v("mon"), L = [];
        if (!n(a) || a < 0 || a > 7000 || !n(f) || f < 0 || f > 10000000 || !n(m) || m < 0 || m > 300) return null;
        if (a === 0 && m === 0) { L.push(g("hydrops") ? "Antenatal SCT with hydrops: urgent fetal medicine — delivery/intervention decision." : "Antenatal SCT: serial scans for size, vascularity, heart failure; plan delivery (caesarean if large)."); return L; }
        if (m === 0) {
          if (g("bleed")) L.push("Bleeding/rupture: resuscitate, transfuse, emergency surgery.");
          L.push(a <= 30 ? "Plan excision with coccygectomy within the first month." : "Age " + a + " days: operate promptly — malignancy risk rises with delay.");
          if (g("internal")) L.push("Internal extension: MRI pelvis/abdomen before surgery; higher recurrence risk.");
          if (f > 0) L.push("AFP " + f + ": baseline for follow-up — interpret with age-specific neonatal ranges.");
        } else {
          if (!g("coccyx")) L.push("Coccyx not removed: high recurrence risk — surgical review.");
          if (g("rise")) L.push("Rising AFP " + m + " months after surgery: imaging for recurrence, oncology referral.");
          else L.push("Follow-up: rectal exam and AFP (3-monthly first year, then yearly) for at least 5–6 years" + (m >= 72 ? " — can consider discharge with advice." : "."));
        }
        return L;
      });
    }
  });
})();
