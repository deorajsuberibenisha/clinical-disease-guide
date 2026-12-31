/* N-405 calculators: cnscalc, djscalc, sidcalc, facalc, tlcalc */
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
    cnscalc(el, U) {
      build(el, U, "Crigler–Najjar", [["tsb", "Total bilirubin (µmol/L)", "e.g. 380"], ["cb", "Conjugated bilirubin (µmol/L)", "e.g. 10"], ["post", "Bilirubin after 2–3 weeks phenobarbital (µmol/L; 0 if not done)", "e.g. 0"]], [["haem", "Evidence of haemolysis"], ["neuro", "Lethargy, high-pitched cry, abnormal tone"], ["ill", "Current infection/fasting/surgery"]], (v, g) => {
        const t = v("tsb"), c = v("cb"), p = v("post"), L = [];
        if (!n(t) || t < 1 || t > 1500 || !n(c) || c < 0 || c > t || !n(p) || p < 0 || p > 1500) return null;
        if (c > 0.2 * t && c > 17) { L.push("Conjugated fraction high: cholestasis pathway, not Crigler–Najjar."); return L; }
        if (g("haem")) L.push("Haemolysis present: treat haemolytic cause first.");
        if (g("neuro")) L.push("NEUROLOGICAL SIGNS: emergency — intensive phototherapy and exchange transfusion.");
        if (t >= 340) L.push("Bilirubin " + t + ": intensive phototherapy" + (g("ill") ? "; treat trigger urgently." : "."));
        else if (t > 85) L.push("Unconjugated bilirubin " + t + ": exclude haemolysis/thyroid; consider UGT1A1 disorder.");
        else L.push("Mild unconjugated rise: likely Gilbert-range.");
        if (p > 0) { const fall = (t - p) / t; L.push(fall >= 0.25 ? "Phenobarbital response (" + Math.round(fall * 100) + "% fall): type 2." : "No meaningful phenobarbital response: type 1 — daily phototherapy, transplant referral."); }
        else if (t > 85 && !g("haem")) L.push("Consider phenobarbital trial to distinguish type 1 vs 2.");
        return L;
      });
    },
    djscalc(el, U) {
      build(el, U, "Inherited conjugated jaundice", [["tb", "Total bilirubin (µmol/L)", "e.g. 60"], ["cb", "Conjugated bilirubin (µmol/L)", "e.g. 35"], ["alt", "ALT (U/L)", "e.g. 25"], ["alp", "ALP (U/L)", "e.g. 80"]], [["us", "Ultrasound normal (no duct dilatation)"], ["copI", "Urine coproporphyrin > 80% isomer I, total normal"], ["copT", "Urine coproporphyrin total raised 2–5×"], ["preg", "Pregnant / on oestrogen pill"], ["itch", "Itch"]], (v, g) => {
        const t = v("tb"), c = v("cb"), a = v("alt"), p = v("alp"), L = [];
        if (!n(t) || t < 1 || t > 1500 || !n(c) || c < 0 || c > t || !n(a) || a < 1 || a > 5000 || !n(p) || p < 10 || p > 3000) return null;
        if (c < 0.2 * t) { L.push("Mostly unconjugated: consider Gilbert/Crigler–Najjar/haemolysis."); return L; }
        if (a > 50 || p > 130) { L.push("Abnormal ALT/ALP: hepatitis or cholestasis work-up, not a benign syndrome."); return L; }
        if (!g("us")) L.push("Ultrasound to exclude obstruction.");
        if (g("copI")) L.push("Dubin–Johnson syndrome pattern — benign, reassure.");
        else if (g("copT")) L.push("Rotor syndrome pattern — benign; review OATP1B-dependent drugs.");
        else if (g("us")) L.push("Isolated conjugated rise with normal enzymes and US: likely Dubin–Johnson/Rotor — urine coproporphyrins or genetics.");
        if (g("preg")) L.push("Pregnancy/oestrogen may worsen DJ jaundice" + (g("itch") ? "; itch — check bile acids (cholestasis of pregnancy)." : "."));
        return L;
      });
    },
    sidcalc(el, U) {
      build(el, U, "Sideroblastic anaemia", [["hb", "Haemoglobin (g/L)", "e.g. 95"], ["mcv", "MCV (fL)", "e.g. 72"], ["fer", "Ferritin (µg/L)", "e.g. 600"]], [["rs", "Marrow ring sideroblasts"], ["inh", "Isoniazid, linezolid or chloramphenicol"], ["etoh", "Heavy alcohol use"], ["zinc", "Zinc supplements/bariatric surgery/neuropathy"], ["male", "Young male, family history"], ["old", "Age > 60, other cytopenias"]], (v, g) => {
        const h = v("hb"), m = v("mcv"), f = v("fer"), L = [];
        if (!n(h) || h < 20 || h > 200 || !n(m) || m < 50 || m > 140 || !n(f) || f < 1 || f > 20000) return null;
        if (f < 30) { L.push("Ferritin " + f + ": iron deficiency, not sideroblastic."); return L; }
        if (f > 300 && !g("rs")) L.push("Anaemia with high ferritin (" + f + "): consider sideroblastic anaemia — film, marrow with Perls stain.");
        if (g("inh")) L.push("Drug cause: stop/replace drug; give pyridoxine with isoniazid.");
        if (g("etoh")) L.push("Alcohol: abstinence, folate, B6.");
        if (g("zinc")) L.push("Check copper and zinc — copper deficiency.");
        if (g("rs")) {
          if (g("male") && m < 80) L.push("Microcytic congenital pattern (likely ALAS2): pyridoxine trial 3 months; genetics.");
          else if (g("old")) L.push("Older with cytopenias: MDS with ring sideroblasts — haematology.");
          else L.push("Ring sideroblasts: exclude reversible causes, then genetics/MDS work-up.");
        }
        if (f > 1000) L.push("Iron overload: chelation or venesection; avoid iron.");
        return L;
      });
    },
    facalc(el, U) {
      build(el, U, "Fanconi anaemia", [["age", "Age (years)", "e.g. 7"], ["plt", "Platelets (×10⁹/L)", "e.g. 60"]], [["thumb", "Thumb/radial ray anomaly"], ["short", "Short stature"], ["cal", "Café-au-lait/hypopigmented spots"], ["kid", "Kidney anomaly"], ["micro", "Microcephaly/microphthalmia"], ["deb", "Positive DEB/MMC breakage test"], ["mouth", "Non-healing oral lesion"]], (v, g) => {
        const a = v("age"), p = v("plt"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(p) || p < 1 || p > 1500) return null;
        const f = ["thumb", "short", "cal", "kid", "micro"].filter(k => g(k)).length;
        if (g("deb")) L.push("Breakage test positive: Fanconi anaemia — gene panel, HSCT planning (reduced-intensity, no radiation), sibling HLA (after FA testing).");
        else if (f >= 2 || (f >= 1 && p < 100)) L.push("Suggestive (" + f + " anomalies" + (p < 100 ? ", low platelets" : "") + "): DEB/MMC chromosome breakage test.");
        else if (p < 100) L.push("Isolated thrombocytopenia: FA possible even without anomalies (25%); consider breakage test in marrow failure.");
        else L.push("Low suspicion.");
        if (g("deb")) L.push("Surveillance: yearly marrow, oral exam every 6 months from age 10, HPV vaccine; avoid radiation/alkylators.");
        if (g("mouth")) L.push("Non-healing oral lesion: biopsy (squamous cell carcinoma risk).");
        return L;
      });
    },
    tlcalc(el, U) {
      build(el, U, "Thallium poisoning", [["ut", "24-h urine thallium (µg/L; 0 if pending)", "e.g. 400"], ["kg", "Weight (kg)", "e.g. 60"], ["hrs", "Hours since ingestion (if known)", "e.g. 24"]], [["gi", "Vomiting/abdominal pain early"], ["neuro", "Painful ascending neuropathy"], ["alo", "Alopecia"], ["coma", "Coma, arrhythmia or respiratory failure"], ["others", "Others affected"]], (v, g) => {
        const u = v("ut"), w = v("kg"), h = v("hrs"), L = [];
        if (!n(u) || u < 0 || u > 100000 || !n(w) || w < 1 || w > 250 || !n(h) || h < 0 || h > 2000) return null;
        const s = ["gi", "neuro", "alo"].filter(k => g(k)).length;
        if (u === 0) L.push(s >= 2 ? "Clinical picture suggests thallium (" + s + "/3) — send 24-h urine (ICP-MS); start charcoal and Prussian blue if strong suspicion." : "Send urine thallium if suspected.");
        else if (u > 200) L.push("Urine thallium " + u + " µg/L: toxic — treat.");
        else if (u >= 100) L.push("Urine " + u + " µg/L: elevated — treat and repeat.");
        else L.push("Urine " + u + " µg/L: below usual treatment threshold (~100).");
        if (u >= 100 || (u === 0 && s >= 2)) L.push("Prussian blue " + Math.round(250 * w) + " mg/day (250 mg/kg/day) in 3–4 doses until urine < 100 µg/L; activated charcoal.");
        if (h <= 48 && (u > 200 || g("coma"))) L.push("Within 48 h and severe: haemodialysis/haemoperfusion.");
        if (g("coma")) L.push("Critical care: airway, cardiac monitoring.");
        if (g("others")) L.push("Cluster: suspect deliberate poisoning — public health/police.");
        return L;
      });
    }
  });
})();
