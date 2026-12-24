/* Calculators for batch N-149 (22 Dec 2026, session fac334e4): bladderstone, renalabscess, prostatitis, gutrauma, hymencheck.
   Sources as named on each page: EAU bladder stones (outlet obstruction 45–79% in adults; endemic stones with dehydration, diarrhoea,
   low animal protein); renal/perinephric abscess series and StatPearls (fever after 4–5 days of antibiotics; < 3 cm antibiotics, > 3 cm or
   failing → drain); AAFP 2024 / JAMA 2025 prostatitis (NIH categories; ciprofloxacin 2–4 weeks; chronic bacterial ≥ 4 weeks; CPPS ≥ 3 months);
   AUA urotrauma and trauma texts (blood at meatus → no catheter; CT for gross haematuria or microscopic + SBP < 90; cystogram with pelvic
   fracture); imperforate hymen reviews (amenorrhoea + cyclical pain + bulging membrane; hymenotomy). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    bladderstone(el, U) {
      el.innerHTML = `<h4>Bladder stone — cause and plan</h4>
<div class="row">${num("age", "Age (years)", "e.g. 7")}${num("cm", "Stone size (cm)", "e.g. 2")}</div>
<div class="checks">${chk("luts", "Poor stream / prostate symptoms")}${chk("neuro", "Spinal injury / neurogenic bladder")}${chk("cath", "Long-term catheter")}${chk("diar", "Recurrent diarrhoea, poor diet")}${chk("uti", "UTI symptoms / positive culture")}${chk("ret", "In retention now")}${chk("endo", "Endoscopic urology available")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = v("age"), cm = v("cm");
        if ((!isNaN(age) && (age < 0 || age > 110)) || (!isNaN(cm) && (cm <= 0 || cm > 15))) { out.innerHTML = ul(["Check age and stone size."]); return; }
        if (!isNaN(age) && age < 16 && !g("neuro") && !g("cath")) L.push("Child without obstruction or neurogenic bladder: likely <b>primary (endemic) stone</b> — check hydration, diarrhoea, diet (animal protein); look for anatomical cause if recurrent.");
        if (g("luts") || (!isNaN(age) && age >= 50)) L.push("Adult: <b>bladder outlet obstruction</b> causes 45–79% — assess prostate/stricture (residual, uroflow) and treat it with the stone.");
        if (g("neuro") || g("cath")) L.push("Neurogenic bladder/catheter: secondary stone — regular bladder imaging and catheter care.");
        if (g("ret")) L.push("Retention: urethral catheter if it passes easily; otherwise suprapubic. Do not force.");
        if (g("uti")) L.push("Culture and treat infection before stone removal.");
        if (!isNaN(cm)) L.push(cm >= 5 ? "Large stone (≥ 5 cm): open cystolithotomy often needed." : g("endo") ? "Endoscopic removal (transurethral/percutaneous cystolithotripsy) — fewer complications than open surgery." : "Refer for endoscopic removal, or open cystolithotomy where endoscopy is unavailable.");
        L.push("Prevention: more fluids, treat diarrhoea, varied diet; stone analysis if available.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    renalabscess(el, U) {
      el.innerHTML = `<h4>Renal / perinephric abscess plan</h4>
<div class="row">${num("cm", "Largest abscess diameter (cm)", "e.g. 3.5")}${num("d", "Days on appropriate IV antibiotics", "e.g. 3")}${sel("t", "Location", [["renal", "Within the kidney"], ["peri", "Perinephric"]])}</div>
<div class="checks">${chk("dm", "Diabetes")}${chk("gas", "Gas on imaging")}${chk("hydro", "Hydronephrosis / obstruction")}${chk("sep", "Septic shock")}${chk("better", "Fever and pain improving")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const cm = v("cm"), d = v("d");
        if ((!isNaN(cm) && (cm <= 0 || cm > 30)) || (!isNaN(d) && (d < 0 || d > 120))) { out.innerHTML = ul(["Check size and days."]); return; }
        if (g("sep")) L.push("<b>Septic shock</b>: resuscitate, cultures, broad-spectrum IV antibiotics, urgent source control (drainage).");
        if (g("gas")) L.push("<b>Gas in or around the kidney</b> — emphysematous infection: urgent urology; drainage or nephrectomy.");
        if (g("hydro")) L.push("Obstruction: decompress now (nephrostomy or stent) — infected obstructed kidney is an emergency.");
        const drain = (!isNaN(cm) && cm > 3) || U.$("[data-k=t]", el).value === "peri";
        if (drain) L.push("Abscess > 3 cm or perinephric: <b>percutaneous (ultrasound/CT-guided) drainage</b> plus IV antibiotics.");
        else if (!isNaN(cm)) L.push("Abscess ≤ 3 cm within the kidney: <b>IV antibiotics alone</b> with close review.");
        if (!isNaN(d) && d >= 3 && !g("better")) L.push("No improvement after 72 h of appropriate antibiotics → drain (and re-image).");
        if (g("dm")) L.push("Diabetes: control glucose tightly; higher risk of severe forms.");
        L.push("Empirical cover for Gram-negatives and S. aureus (e.g. ceftriaxone ± cloxacillin); adjust to cultures; repeat imaging until resolved.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    prostatitis(el, U) {
      el.innerHTML = `<h4>Prostatitis — NIH category and plan</h4>
<div class="row">${num("mo", "Duration of symptoms (months)", "e.g. 0.2")}${num("age", "Age", "e.g. 45")}</div>
<div class="checks">${chk("fev", "Fever / rigors")}${chk("tender", "Tender, boggy prostate")}${chk("cult", "Positive urine culture")}${chk("rec", "Recurrent UTIs with the same organism")}${chk("ret", "Poor stream / retention")}${chk("ill", "Septic / vomiting")}${chk("sti", "New sexual partner / discharge")}${chk("pain", "Pelvic/perineal pain without infection")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const mo = v("mo"), age = v("age");
        if ((!isNaN(mo) && (mo < 0 || mo > 600)) || (!isNaN(age) && (age < 10 || age > 110))) { out.innerHTML = ul(["Check the numbers."]); return; }
        if (g("fev") && (g("tender") || g("cult"))) {
          L.push("<b>Category I — acute bacterial prostatitis.</b> Urine (± blood) cultures.");
          L.push(g("ill") ? "Septic/vomiting: IV ceftriaxone or piperacillin–tazobactam, then oral to complete." : "Well: ciprofloxacin 500 mg twice daily for <b>2–4 weeks</b> (co-trimoxazole or doxycycline for 6 weeks as alternatives).");
          if (g("ret")) L.push("Check post-void residual; retention → suprapubic catheter preferred.");
          L.push("Still febrile at 72 h → imaging for prostate abscess.");
        } else if (g("rec") || (g("cult") && !g("fev"))) L.push("<b>Category II — chronic bacterial prostatitis</b>: culture-guided fluoroquinolone for at least 4 weeks.");
        else if (g("pain") && (isNaN(mo) || mo >= 3)) L.push("<b>Category III — chronic pelvic pain syndrome</b> (≥ 3 months, no infection): explain; alpha-blocker for voiding symptoms, analgesia, pelvic floor physiotherapy, psychological support — avoid repeated antibiotics.");
        else if (g("pain")) L.push("Pelvic pain < 3 months without infection: culture, review — CPPS needs ≥ 3 months.");
        else L.push("Tick findings to classify (most prostatitis is CPPS; bacterial forms are about 10%).");
        if (g("sti") || (!isNaN(age) && age < 35)) L.push("Test for gonorrhoea/chlamydia and treat partners (see sti-adult).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    gutrauma(el, U) {
      el.innerHTML = `<h4>Kidney, bladder or urethral injury?</h4>
<div class="row">${num("sbp", "Systolic BP", "e.g. 100")}${sel("h", "Haematuria", [["none", "None"], ["micro", "Microscopic"], ["gross", "Gross (visible)"]])}</div>
<div class="checks">${chk("meatus", "Blood at urethral meatus")}${chk("prost", "High-riding prostate / perineal butterfly bruise")}${chk("void", "Cannot pass urine")}${chk("pelvis", "Pelvic fracture")}${chk("rib", "Lower rib/flank injury")}${chk("perit", "Peritonitis")}${chk("scrot", "Scrotal swelling/pain")}${chk("decel", "Major deceleration / fall from height")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const sbp = parseFloat(v("sbp")), h = v("h");
        if (!isNaN(sbp) && (sbp < 30 || sbp > 250)) { out.innerHTML = ul(["Check BP."]); return; }
        if (g("meatus") || g("prost")) L.push("<b>Suspected urethral injury — do NOT pass a urethral catheter.</b> Retrograde urethrogram, or suprapubic catheter if the bladder is full; urology.");
        if (h === "gross" || (h === "micro" && !isNaN(sbp) && sbp < 90) || (h !== "none" && g("decel"))) L.push("Renal imaging: <b>CT with IV contrast and delayed phase</b> (AUA). Stable renal injury → non-operative care.");
        else if (h === "micro") L.push("Microscopic haematuria, normotensive, no concerning mechanism: renal imaging not routinely needed (AUA); repeat urinalysis.");
        if (g("pelvis") && (h === "gross" || g("void"))) L.push("Pelvic fracture with gross haematuria/cannot void: <b>retrograde cystogram</b> for bladder rupture.");
        if (g("perit") && h !== "none") L.push("Peritonitis + haematuria: intraperitoneal bladder rupture likely → laparotomy repair.");
        if (g("rib")) L.push("Lower rib/flank injury: kidney (and liver/spleen) at risk.");
        if (g("scrot")) L.push("Scrotal injury: ultrasound; explore if rupture or torsion cannot be excluded.");
        if (!isNaN(sbp) && sbp < 90) L.push("Shock: primary survey and haemorrhage control first; renal bleeding may need embolisation/surgery.");
        if (!L.length) L.push("No urinary-tract red flags ticked: dipstick urine and re-examine.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    hymencheck(el, U) {
      el.innerHTML = `<h4>Amenorrhoea with pelvic pain — outflow obstruction?</h4>
<div class="row">${num("age", "Age (years)", "e.g. 14")}</div>
<div class="checks">${chk("breast", "Breasts developed")}${chk("cyc", "Monthly (cyclical) lower abdominal pain")}${chk("bulge", "Bluish bulging membrane at introitus")}${chk("mass", "Lower abdominal/pelvic mass")}${chk("ret", "Urinary retention")}${chk("hymen", "Hymen appears normal and open")}${chk("preg", "Pregnancy test positive")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], age = v("age");
        if (!isNaN(age) && (age < 0 || age > 30)) { out.innerHTML = ul(["Check age."]); return; }
        if (g("preg")) { L.push("<b>Pregnancy</b> — manage accordingly (amenorrhoea work-up stops here)."); out.innerHTML = ul(L); return; }
        if (g("bulge")) L.push("<b>Imperforate hymen with haematocolpos</b> — pathognomonic sign. Analgesia, catheter if retention, ultrasound, gynaecology for hymenotomy.");
        else if (g("breast") && g("cyc") && g("hymen")) L.push("Hymen open but obstructed picture: consider <b>transverse vaginal septum</b> or other outflow anomaly — ultrasound/MRI, gynaecology.");
        else if (g("breast") && g("cyc")) L.push("Breasts + cyclical pain + no periods: <b>examine the vulva</b> (consent, chaperone) for a bulging membrane; pelvic ultrasound.");
        else if (!g("breast")) L.push("No breast development: think constitutional delay or other causes of delayed puberty (see puberty-disorders).");
        if (g("ret")) L.push("Retention: catheterise; haematocolpos can compress the urethra.");
        if (g("mass")) L.push("Pelvic mass: ultrasound for haematocolpos/haematometra vs ovarian mass.");
        L.push("Do not needle-aspirate; formal hymenotomy prevents infection, endometriosis and infertility.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
