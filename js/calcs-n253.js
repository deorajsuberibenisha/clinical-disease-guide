/* N-253 calculators: fdcalc, badcalc, lynchcalc, cbdcalc, hydrocalc. Sources on each page (Rome IV/BSG 2022, BSG 2018, BSG/ACPGBI 2019, ASGE 2019, EAU/NICE). */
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
    fdcalc(el, U) {
      build(el, U, "Dyspepsia triage (Rome IV)", [["age", "Age (years)", "e.g. 38"], ["months", "Symptom duration (months)", "e.g. 8"]], [["full", "Postprandial fullness / early satiety"], ["pain", "Epigastric pain or burning"], ["wl", "Weight loss"], ["dysph", "Dysphagia / persistent vomiting"], ["bleed", "GI bleeding / iron-deficiency anaemia"], ["fh", "Family history of gastric cancer"], ["asia", "High gastric-cancer-incidence region (e.g. Bhutan)"], ["hp", "H. pylori already tested and treated"], ["ppi", "Failed 8 weeks of PPI"]], (v, g) => {
        const a = v("age"), m = v("months"), L = [];
        if (!n(a) || a < 12 || a > 110 || !n(m) || m < 0 || m > 600) return null;
        const thr = g("asia") ? 45 : 60;
        const alarm = g("wl") || g("dysph") || g("bleed") || (g("fh") && a >= 40);
        if (alarm || a >= thr) { L.push("ENDOSCOPY indicated (" + (alarm ? "alarm feature" : "age ≥ " + thr) + ") — urgent if dysphagia, bleeding or weight loss."); }
        if (!g("full") && !g("pain")) { L.push("No cardinal dyspeptic symptoms — reconsider diagnosis."); return L; }
        const sub = g("full") && g("pain") ? "overlap PDS + EPS" : g("full") ? "postprandial distress syndrome (PDS)" : "epigastric pain syndrome (EPS)";
        L.push((m >= 6 ? "Pattern fits functional dyspepsia — " : "Duration < 6 months (Rome IV needs onset ≥ 6 months) — provisional: ") + sub + (alarm || a >= thr ? " (after normal endoscopy)." : "."));
        if (!g("hp")) L.push("Step 1: test and treat H. pylori (breath test or stool antigen).");
        else if (!g("ppi")) L.push("Step 2: PPI standard dose 4–8 weeks; stop if no response.");
        else L.push("Step 3: low-dose amitriptyline 10 mg nocte (titrate to 30–50 mg)" + (g("full") ? "; prokinetic short-term or mirtazapine if early satiety with weight loss." : "."));
        L.push("All: explain gut–brain model, exercise, small low-fat meals; consider CBT/hypnotherapy; avoid opioids and repeated endoscopy.");
        return L;
      });
    },
    badcalc(el, U) {
      build(el, U, "Bile acid diarrhoea", [["sehcat", "SeHCAT 7-day retention (%, optional)", "e.g. 8"], ["ileum", "Ileal resection length (cm, 0 if none)", "e.g. 0"]], [["watery", "Chronic watery diarrhoea / urgency"], ["noct", "Nocturnal stools"], ["chole", "Previous cholecystectomy"], ["crohn", "Ileal Crohn's / pelvic radiation"], ["red", "Red flags (bleeding, weight loss, anaemia, age > 50 new onset)"], ["excl", "Coeliac, colitis, infection, cancer excluded"]], (v, g) => {
        const s = v("sehcat"), il = v("ileum"), L = [];
        if ((n(s) && (s < 0 || s > 100)) || !n(il) || il < 0 || il > 600) return null;
        if (g("red") && !g("excl")) L.push("Red flags: colonoscopy/FIT, bloods first.");
        const type = il > 0 || g("crohn") ? "Type 1 (ileal)" : g("chole") ? "Type 3 (post-cholecystectomy)" : "Type 2 (primary) or type 3";
        if (n(s)) L.push(s < 15 ? "SeHCAT " + s + "%: bile acid diarrhoea — " + (s < 5 ? "severe (good response expected)." : s < 10 ? "moderate." : "mild.") : "SeHCAT " + s + "% (≥ 15%): BAD unlikely — consider other causes.");
        else if (g("watery") && (g("noct") || g("chole") || g("crohn") || il > 0)) L.push("Clinical suspicion of BAD — SeHCAT/C4 if available, otherwise empirical sequestrant trial" + (g("excl") ? "." : " after excluding coeliac, colitis and cancer."));
        else L.push("Low clinical suspicion — complete chronic diarrhoea work-up.");
        if (!(n(s) && s >= 15)) L.push("Likely " + type + ". Colestyramine 4 g daily, titrate to effect (or colesevelam); separate other drugs (1 h before / 4–6 h after); low-fat diet; loperamide adjunct.");
        if (il > 100) L.push("Resection > 100 cm: fat malabsorption likely — sequestrants may worsen steatorrhoea; low-fat diet, check B12 and fat-soluble vitamins.");
        return L;
      });
    },
    lynchcalc(el, U) {
      build(el, U, "Lynch syndrome plan", [["age", "Current age (years)", "e.g. 32"]], [["mlh1", "MLH1 or MSH2/EPCAM carrier (untick for MSH6/PMS2)"], ["pms2", "PMS2 carrier (lower risk)"], ["female", "Female"], ["done", "Childbearing complete"], ["crc", "Previous colorectal cancer"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 110) return null;
        const start = g("mlh1") ? 25 : 35;
        L.push(a >= start ? "Colonoscopy every 2 years now (UK from " + start + "; NCCN 1–2-yearly from 20–25 for MLH1/MSH2)." : "Start 2-yearly colonoscopy at age " + start + " (in " + (start - a) + " years).");
        if (a >= 18) L.push("Aspirin 150–300 mg daily for ≥ 2 years reduces colorectal cancer (CAPP2) — discuss bleeding risk.");
        if (g("female")) {
          const rr = g("pms2") ? 50 : 35;
          L.push(a >= rr && g("done") ? "Offer risk-reducing hysterectomy + BSO now" + (g("pms2") ? " (PMS2: from ~50)." : ".") : "Risk-reducing hysterectomy + BSO after childbearing, from ~" + rr + "; meanwhile report abnormal bleeding promptly.");
        }
        if (g("crc")) L.push("Previous CRC: metachronous risk — continue surveillance; extended colectomy is an option at first surgery.");
        L.push("Cascade testing for first-degree relatives; consider H. pylori testing; dMMR cancers respond to checkpoint inhibitors.");
        return L;
      });
    },
    cbdcalc(el, U) {
      build(el, U, "CBD stone risk (ASGE 2019)", [["bili", "Total bilirubin (µmol/L)", "e.g. 80"], ["cbd", "CBD diameter on ultrasound (mm)", "e.g. 8"], ["age", "Age (years)", "e.g. 50"]], [["stone", "CBD stone seen on US/CT/MRI"], ["chol", "Clinical cholangitis (fever, jaundice, RUQ pain)"], ["lft", "Abnormal liver tests (other than bilirubin)"], ["shock", "Hypotension, confusion or organ failure"], ["chole", "Post-cholecystectomy"]], (v, g) => {
        const b = v("bili"), d = v("cbd"), a = v("age"), L = [];
        if (!n(b) || b < 0 || b > 1500 || !n(d) || d < 1 || d > 40 || !n(a) || a < 1 || a > 110) return null;
        const dil = d > (g("chole") ? 8 : 6);
        if (g("chol")) L.push(g("shock") ? "SEVERE cholangitis: resuscitate, cultures, antibiotics, URGENT biliary drainage (< 24 h)." : "Cholangitis: antibiotics + ERCP drainage (early).");
        const high = g("stone") || g("chol") || (b > 68 && dil);
        const inter = !high && (g("lft") || b > 20 || a > 55 || dil);
        if (high) L.push("HIGH risk (> 50%): proceed to ERCP (or laparoscopic CBD exploration at cholecystectomy).");
        else if (inter) L.push("INTERMEDIATE risk (10–50%): EUS or MRCP first (or intra-operative cholangiography).");
        else L.push("LOW risk (< 10%): cholecystectomy without further CBD imaging.");
        L.push("Bilirubin " + (b / 17.1).toFixed(1) + " mg/dL; CBD " + d + " mm (" + (dil ? "dilated" : "not dilated") + "). Rectal diclofenac/indomethacin 100 mg before ERCP; cholecystectomy afterwards.");
        return L;
      });
    },
    hydrocalc(el, U) {
      build(el, U, "Hydronephrosis triage", [["cr", "Creatinine (µmol/L)", "e.g. 180"], ["k", "Potassium (mmol/L)", "e.g. 5.2"], ["bladder", "Bladder volume on scan (mL)", "e.g. 100"]], [["fever", "Fever / sepsis / positive urine culture"], ["bilat", "Bilateral hydronephrosis"], ["solitary", "Solitary or transplant kidney"], ["stone", "Stone on imaging"], ["pelvic", "Pelvic mass / known malignancy"], ["preg", "Pregnant, asymptomatic, right-sided mild"], ["terminal", "Advanced incurable cancer"]], (v, g) => {
        const c = v("cr"), k = v("k"), bl = v("bladder"), L = [];
        if (!n(c) || c < 20 || c > 3000 || !n(k) || k < 1.5 || k > 10 || !n(bl) || bl < 0 || bl > 5000) return null;
        if (bl >= 400) L.push("Bladder " + bl + " mL: urinary retention — catheterise first; monitor for post-obstructive diuresis (> 200 mL/h).");
        if (k >= 6.5) L.push("K " + k + ": treat hyperkalaemia urgently (ECG, calcium, insulin–glucose).");
        if (g("preg") && !g("fever") && c < 100) { L.push("Likely physiological hydronephrosis of pregnancy — observe; reassess if pain/fever."); return L; }
        if (g("fever")) L.push("INFECTED OBSTRUCTED KIDNEY: EMERGENCY decompression (nephrostomy or ureteric stent) + IV antibiotics.");
        else if ((g("bilat") || g("solitary")) && c > 130 && bl < 400) L.push("Upper-tract obstruction with AKI (bilateral/solitary): urgent decompression" + (g("terminal") ? " — discuss goals of care first." : "."));
        else L.push("No emergency features: CT (KUB if stone suspected, urogram/contrast if mass) to find cause; MAG3 for function.");
        if (g("stone")) L.push("Stone: manage by size/location (MET with tamsulosin for distal ≤ 10 mm if uncomplicated).");
        if (g("pelvic")) L.push("Pelvic malignancy (e.g. cervical cancer): stent/nephrostomy per prognosis and oncological plan.");
        return L;
      });
    }
  });
})();
