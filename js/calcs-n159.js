/* Calculators for batch N-159 (22 Dec 2026): tmcheck, anacheck, sfcalc, raddose, tdmcalc.
   Sources as named on each page: AAFP/HSE tumour markers (uses; benign causes compiled); JFP/VUMC/UNC ANA (titre, pattern logic);
   StatPearls/UMEM/JBJI synovial fluid (bands, crystals); MotherToBaby/CMAJ/Radiopaedia doses (approximate); MSD/LITFL/NHS TDM ranges
   (sampling times and Sheiner-Tozer correction recalled). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    tmcheck(el, U) {
      const M = {
        cea: ["Monitoring known colorectal cancer (baseline before surgery, then follow-up)", "Smoking, IBD, cirrhosis, pancreatitis, kidney failure"],
        ca125: ["Postmenopausal pelvic mass (RMI); monitoring ovarian cancer", "Menstruation, endometriosis, pregnancy, ascites, pleural/peritoneal inflammation, liver disease"],
        ca199: ["Pancreatic/biliary mass differential; monitoring", "Biliary obstruction, cholangitis, pancreatitis, cirrhosis, IBD (and absent in Lewis-negative people)"],
        afp: ["HCC surveillance in cirrhosis with ultrasound; testicular mass", "Hepatitis, cirrhosis, pregnancy, slight rise in smokers"],
        hcg: ["Testicular mass; gestational trophoblastic disease", "Pregnancy, hypogonadism (low level), cannabis"],
        psa: ["Prostate symptoms/shared-decision testing; monitoring prostate cancer", "BPH, prostatitis, UTI, urinary retention, catheter, recent ejaculation or vigorous cycling"]
      };
      el.innerHTML = `<h4>Is this tumour marker useful here?</h4>
<div class="row">${sel("m", "Marker", [["cea", "CEA"], ["ca125", "CA-125"], ["ca199", "CA 19-9"], ["afp", "AFP"], ["hcg", "β-hCG"], ["psa", "PSA"]])}${sel("ctx", "Reason", [["scr", "Screening a well person"], ["vague", "Vague symptoms / weight loss panel"], ["mass", "Specific mass or organ finding"], ["known", "Known cancer — monitoring"], ["risk", "Defined high-risk surveillance (e.g. cirrhosis)"]])}${num("v", "Result (optional)", "e.g. 45")}${num("prev", "Previous result (optional)", "e.g. 20")}</div>
<div class="checks">${chk("fin", "On finasteride/dutasteride (PSA)")}${chk("ben", "Possible benign cause present")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const m = U.$("[data-k=m]", el).value, c = U.$("[data-k=ctx]", el).value, v = parseFloat(U.$("[data-k=v]", el).value), p = parseFloat(U.$("[data-k=prev]", el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if ((!isNaN(v) && (v < 0 || v > 1e6)) || (!isNaN(p) && (p < 0 || p > 1e6))) { out.innerHTML = ul(["Check values."]); return; }
        L.push(`Main use: ${M[m][0]}.`);
        if (c === "scr") L.push(m === "psa" ? "PSA screening: only after shared decision (benefits and harms); not routine for all men." : "<b>Not a screening test</b> — do not order.");
        else if (c === "vague") L.push("<b>Do not order a marker panel</b> for vague symptoms: investigate the symptom directly (examination, FBC, imaging).");
        else if (c === "risk" && m !== "afp") L.push("Surveillance role is mainly AFP + ultrasound in cirrhosis/chronic hepatitis B.");
        else L.push("Appropriate indication.");
        L.push(`Benign causes to exclude: ${M[m][1]}.`);
        if (m === "psa" && g("fin") && !isNaN(v)) L.push(`5-α-reductase inhibitor: adjusted PSA ≈ <b>${(v * 2).toFixed(1)}</b> (double the value).`);
        if (!isNaN(v) && !isNaN(p) && p > 0) { const ch = (v - p) / p * 100; L.push(`Change from previous: <b>${ch > 0 ? "+" : ""}${ch.toFixed(0)}%</b>${ch > 25 ? " — rising: repeat to confirm, image if monitoring known cancer" : ""}.`); }
        if (g("ben")) L.push("Repeat after the benign cause settles (e.g. 6 weeks after UTI for PSA; outside menses for CA-125).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    anacheck(el, U) {
      el.innerHTML = `<h4>ANA result interpreter</h4>
<div class="row">${sel("t", "ANA titre", [["0", "Negative"], ["40", "1:40"], ["80", "1:80"], ["160", "1:160"], ["320", "1:320"], ["640", "≥ 1:640"]])}${sel("p", "Pattern", [["h", "Homogeneous"], ["s", "Speckled"], ["n", "Nucleolar"], ["c", "Centromere"], ["o", "Other / not given"]])}</div>
<div class="checks">${chk("rash", "Photosensitive/malar rash or oral ulcers")}${chk("art", "Inflammatory arthritis")}${chk("ser", "Serositis")}${chk("cyt", "Cytopenias")}${chk("ren", "Proteinuria / active urine")}${chk("ray", "Raynaud with skin thickening or puffy fingers")}${chk("sicca", "Dry eyes/mouth")}${chk("weak", "Proximal weakness / high CK")}${chk("fat", "Fatigue or widespread pain only")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const t = +U.$("[data-k=t]", el).value, p = U.$("[data-k=p]", el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const feats = ["rash", "art", "ser", "cyt", "ren", "ray", "sicca", "weak"].filter(g).length;
        if (t === 0) { L.push("<b>ANA negative</b>: SLE very unlikely — do not order ENA/dsDNA." + (g("art") ? " For arthritis, RF and anti-CCP are separate tests." : "")); out.innerHTML = ul(L); return; }
        if (feats === 0) L.push(`ANA 1:${t} without specific features: ${t <= 160 ? "common in healthy people (up to 30% at ≥ 1:40) — <b>no further tests</b>" : "high titre — clinical review; consider ENA once, rheumatology if features develop"}.`);
        else {
          L.push(`ANA 1:${t} with ${feats} feature(s): <b>${t >= 160 || feats >= 2 ? "significant" : "possibly significant"}</b> — rheumatology review.`);
          const nx = [];
          if (p === "h" || g("rash") || g("ren") || g("ser") || g("cyt")) nx.push("anti-dsDNA, C3/C4");
          if (p === "s" || g("sicca") || g("ray") || g("weak")) nx.push("ENA (Ro, La, Sm, RNP, Scl-70, Jo-1)");
          if (p === "n" || p === "c" || g("ray")) nx.push("scleroderma antibodies (Scl-70, centromere)");
          if (g("weak")) nx.push("CK, myositis antibodies");
          if (nx.length) L.push("Next: " + [...new Set(nx)].join("; ") + ".");
          if (g("ren")) L.push("<b>Active urine</b>: urgent creatinine, urine PCR, nephrology (lupus nephritis/vasculitis — consider ANCA).");
        }
        if (g("fat") && feats === 0) L.push("Fatigue/widespread pain alone does not warrant autoantibody panels.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    sfcalc(el, U) {
      el.innerHTML = `<h4>Synovial fluid interpretation</h4>
<div class="row">${num("w", "WBC (/µL)", "e.g. 65000")}${num("n", "Neutrophils (%)", "e.g. 90")}${sel("x", "Crystals", [["0", "None seen / not done"], ["msu", "Needle, negative birefringence (urate)"], ["cpp", "Rhomboid, weak positive (CPPD)"]])}${sel("gr", "Gram stain", [["0", "Negative / pending"], ["1", "Organisms seen"]])}${sel("ap", "Appearance", [["c", "Clear"], ["t", "Turbid"], ["p", "Purulent"], ["b", "Bloody"]])}</div>
<div class="checks">${chk("pro", "Prosthetic joint")}${chk("imm", "Immunosuppressed / diabetic")}${chk("abx", "Antibiotics before aspiration")}${chk("fev", "Fever / systemically unwell")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const w = parseFloat(U.$("[data-k=w]", el).value), n = parseFloat(U.$("[data-k=n]", el).value), x = U.$("[data-k=x]", el).value, gr = U.$("[data-k=gr]", el).value === "1", ap = U.$("[data-k=ap]", el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if ((!isNaN(w) && (w < 0 || w > 500000)) || (!isNaN(n) && (n < 0 || n > 100))) { out.innerHTML = ul(["Check values."]); return; }
        if (ap === "b") L.push("Haemarthrosis: trauma (fracture, ligament), anticoagulants, haemophilia, PVNS — X-ray; check clotting.");
        if (g("pro")) { L.push(`Prosthetic joint: infection likely if WBC &gt; 3000 or neutrophils &gt; 80%${!isNaN(w) && w > 3000 ? " — <b>meets threshold</b>" : ""} — orthopaedics.`); }
        let cat = "";
        if (!isNaN(w)) cat = w < 200 ? "Normal" : w < 2000 ? "Non-inflammatory (OA, trauma)" : w <= 50000 ? "Inflammatory" : "Septic range";
        if (cat) L.push(`Category: <b>${cat}</b>${!isNaN(n) ? `, neutrophils ${n}%` : ""}.`);
        const highW = !isNaN(w) && w > 50000, pmn = !isNaN(n) && n > 75;
        if (gr || ap === "p" || (highW && pmn && !x)) L.push("<b>Septic arthritis likely</b>: blood cultures, IV antibiotics now, orthopaedic washout.");
        else if (x !== "0") {
          L.push(`<b>${x === "msu" ? "Gout" : "CPPD (pseudogout)"}</b> crystals.`);
          if (!isNaN(w) && w > 85000) L.push("Count &gt; 85,000 despite crystals: <b>treat as septic</b> until culture negative (coexistence reported).");
          else if (highW || g("fev")) L.push("High count or fever: crystals do not exclude infection — consider empirical antibiotics pending culture.");
          else L.push("Treat crystal arthritis; review culture at 48 h.");
        } else if (!isNaN(w) && w > 2000) L.push((g("imm") || g("abx") || g("fev")) ? "Inflammatory range but risk factors: septic arthritis not excluded — consider antibiotics pending culture." : "Inflammatory without crystals: RA, reactive, spondyloarthritis, gonococcal (NAAT) — culture pending.");
        if (!L.length) L.push("Enter results.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    raddose(el, U) {
      const T = [["cxr", "Chest X-ray", 0.1, 0.01], ["axr", "Abdominal X-ray", 0.7, 2], ["limb", "Limb X-ray", 0.005, 0], ["spine", "Lumbar spine X-ray", 1.5, 3], ["cth", "CT head", 2, 0.01], ["ctpa", "CT chest / CTPA", 7, 0.5], ["cta", "CT abdomen/pelvis", 10, 20], ["vq", "V/Q scan", 1.5, 0.3]];
      el.innerHTML = `<h4>Radiation dose estimator (approximate)</h4>
<div class="row">${T.map(([k, l]) => num(k, l + " — number", "e.g. 1")).join("")}</div>
<div class="checks">${chk("preg", "Patient pregnant")}${chk("child", "Child")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        let eff = 0, fet = 0, bad = false;
        T.forEach(([k, , e, f]) => { const n = parseFloat(U.$(`[data-k=${k}]`, el).value); if (isNaN(n)) return; if (n < 0 || n > 50 || n % 1) bad = true; eff += n * e; fet += n * f; });
        if (bad) { out.innerHTML = ul(["Enter whole numbers 0–50."]); return; }
        const L = [];
        if (eff === 0) { out.innerHTML = ul(["Enter number of each examination."]); return; }
        const days = eff / 3 * 365;
        L.push(`Effective dose ≈ <b>${eff < 1 ? eff.toFixed(2) : eff.toFixed(1)} mSv</b> ≈ ${days < 60 ? Math.round(days) + " days" : (days / 365).toFixed(1) + " years"} of natural background (~3 mSv/year).`);
        if (U.$("[data-k=preg]", el).checked) {
          L.push(`Estimated fetal dose ≈ <b>${fet < 1 ? fet.toFixed(2) : fet.toFixed(1)} mGy</b> — ${fet <= 50 ? "below 50 mGy: negligible risk; do not withhold indicated imaging" : "above 50 mGy: ask radiation physicist for formal estimate and counsel"}.`);
          L.push("CT abdomen fetal dose varies 8–30 mGy by protocol; values here are rough.");
        }
        if (U.$("[data-k=child]", el).checked) L.push("Children are more radiosensitive: use decision rules, ultrasound first where possible, and paediatric CT protocols.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    tdmcalc(el, U) {
      el.innerHTML = `<h4>Drug level interpreter</h4>
<div class="row">${sel("d", "Drug", [["dig", "Digoxin (µg/L)"], ["li", "Lithium (mmol/L)"], ["phe", "Phenytoin (mg/L)"], ["cbz", "Carbamazepine (mg/L)"], ["van", "Vancomycin trough (mg/L)"], ["gen", "Gentamicin trough (mg/L)"]])}${num("v", "Level", "e.g. 1.4")}${num("h", "Hours since last dose", "e.g. 12")}${num("alb", "Albumin g/L (phenytoin)", "e.g. 25")}${num("days", "Days since start/dose change", "e.g. 7")}</div>
<div class="checks">${chk("tox", "Signs of toxicity")}${chk("hf", "Heart failure indication (digoxin)")}${chk("aki", "AKI / falling eGFR")}${chk("lowk", "Low potassium or magnesium")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const R = { dig: [0.5, 2.0, 6, 7], li: [0.6, 1.0, 12, 5], phe: [10, 20, 0, 14], cbz: [4, 12, 0, 14], van: [10, 20, 0, 2], gen: [0, 1, 0, 0] };
      const go = () => {
        const d = U.$("[data-k=d]", el).value, v = parseFloat(U.$("[data-k=v]", el).value), h = parseFloat(U.$("[data-k=h]", el).value), alb = parseFloat(U.$("[data-k=alb]", el).value), dy = parseFloat(U.$("[data-k=days]", el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (isNaN(v)) { out.innerHTML = ul(["Enter level."]); return; }
        if (v < 0 || v > 200 || (!isNaN(h) && (h < 0 || h > 168)) || (!isNaN(alb) && (alb < 5 || alb > 60)) || (!isNaN(dy) && (dy < 0 || dy > 3650))) { out.innerHTML = ul(["Check values."]); return; }
        let [lo, hi, minH, ss] = R[d];
        if (d === "dig" && g("hf")) hi = 1.0;
        if (d === "li" && !g("tox")) hi = 1.2;
        let lvl = v;
        if (d === "phe" && !isNaN(alb) && alb < 35) { lvl = v / (0.2 * alb / 10 + 0.1); L.push(`Albumin-corrected phenytoin (Sheiner-Tozer) ≈ <b>${lvl.toFixed(1)} mg/L</b>${g("aki") ? " (formula less reliable in renal failure — free level preferred)" : ""}.`); }
        if (minH && !isNaN(h) && (d === "dig" ? h < minH : Math.abs(h - minH) > 2)) L.push(`<b>Timing</b>: ${d === "dig" ? "sample ≥ 6 h after dose" : "sample 12 h after dose"} — this level (${h} h) may mislead; repeat.`);
        if (ss && !isNaN(dy) && dy < ss) L.push(`Not yet at steady state (~${ss} days) — level will rise further.`);
        const st = lvl < lo ? "low" : lvl > hi ? "high" : "in range";
        L.push(`Level ${v} → <b>${st}</b> (target ${d === "gen" ? "trough &lt; 1" : lo + "–" + hi}).`);
        if (st === "high" || g("tox")) {
          const A = { dig: "hold digoxin, ECG, correct K/Mg; digoxin Fab if arrhythmia or very high level", li: "hold lithium, IV fluids, check creatinine; haemodialysis if severe/neuro signs or level &gt; 4 (&gt; 2.5 with AKI)", phe: "hold dose; restart lower (non-linear kinetics — small dose changes give big level changes)", cbz: "hold; check sodium; supportive care", van: "extend interval/reduce dose; check creatinine", gen: "extend interval; check creatinine; consider alternative" };
          L.push(A[d] + ".");
        } else if (st === "low") L.push("Check adherence and timing before increasing dose.");
        if (g("tox") && st !== "high") L.push("Toxicity with an in-range level: treat the patient, not the number.");
        if (d === "dig" && g("lowk")) L.push("Low K/Mg increases digoxin toxicity at any level.");
        if (g("aki") && (d === "li" || d === "gen" || d === "van" || d === "dig")) L.push("AKI: renally cleared drug — expect rising levels; recheck within 24–48 h.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
