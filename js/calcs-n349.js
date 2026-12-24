/* N-349 calculators: belchcalc, ddcalc, hhcalc, chylecalc, monohtncalc. Sources on each page (Rome IV belching reviews, ACG 2021 anorectal disorders, hypoxic hepatitis cohorts, chylous ascites reviews, monogenic hypertension reviews). */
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
    belchcalc(el, U) {
      build(el, U, "Belching tool", [["days", "Days per week with bothersome belching", "e.g. 5"]], [["talk", "Worse when talking/stressed, absent asleep"], ["regurg", "Effortless regurgitation of food after meals"], ["reflux", "Heartburn/regurgitation of acid"], ["red", "Dysphagia, weight loss, vomiting, GI bleeding"], ["anx", "Marked anxiety"]], (v, g) => {
        const d = v("days"), L = [];
        if (!n(d) || d < 0 || d > 7) return null;
        if (g("red")) { L.push("Red flags: endoscopy before functional diagnosis."); return L; }
        if (g("regurg")) L.push("Effortless regurgitation: consider rumination syndrome (diaphragmatic breathing).");
        if (d > 3) L.push("Meets Rome IV frequency (> 3 days/week)" + (g("talk") ? ": supragastric belching likely." : ": belching disorder."));
        else L.push("Below Rome IV frequency: reassure, review.");
        if (d > 3) L.push("Explain air-swallowing mechanism; diaphragmatic breathing; speech/behavioural therapy or CBT.");
        if (g("reflux")) L.push("Treat coexisting reflux (PPI trial) — but not for belching alone.");
        if (g("anx")) L.push("Address anxiety (psychological therapy).");
        return L;
      });
    },
    ddcalc(el, U) {
      build(el, U, "Dyssynergic defecation tool", [["bet", "Balloon expulsion time (seconds; 0 if not done)", "e.g. 0"]], [["strain", "Prolonged straining / blockage sensation"], ["digit", "Digital evacuation or splinting"], ["dre", "Paradoxical contraction on DRE bear-down"], ["mano", "Dyssynergic pattern on manometry"], ["alarm", "Weight loss, bleeding, anaemia, age > 50 new"], ["lax", "Failed fibre and laxatives"]], (v, g) => {
        const b = v("bet"), L = [];
        if (!n(b) || b < 0 || b > 1200) return null;
        if (g("alarm")) L.push("Alarm features: colonoscopy first.");
        const tests = (g("mano") ? 1 : 0) + (b > 60 ? 1 : 0);
        if (b > 0) L.push("Balloon expulsion " + b + " s: " + (b > 60 ? "abnormal (> 1 minute)." : "normal."));
        if (tests >= 2) L.push("Two abnormal tests: dyssynergic defecation confirmed (Rome IV) — biofeedback therapy.");
        else if (g("strain") || g("digit") || g("dre")) L.push("Suspected dyssynergia: normalise stool form" + (g("lax") ? "; arrange anorectal manometry + balloon expulsion." : " first, then test if no better."));
        else L.push("Features not suggestive: consider slow transit, IBS-C, medication, thyroid.");
        return L;
      });
    },
    hhcalc(el, U) {
      build(el, U, "Hypoxic hepatitis tool", [["ast", "Peak AST or ALT (U/L)", "e.g. 2500"], ["uln", "Upper limit of normal (U/L)", "e.g. 40"]], [["event", "Shock, heart failure, hypoxaemia in last 48 h"], ["ldh", "LDH markedly raised"], ["fall", "Fell ~50% within 72 h"], ["pcm", "Paracetamol ingestion possible"], ["inr", "INR > 1.5 or encephalopathy"]], (v, g) => {
        const a = v("ast"), u = v("uln"), L = [];
        if (!n(a) || a <= 0 || a > 100000 || !n(u) || u <= 0 || u > 200) return null;
        const x = Math.round(a / u);
        if (g("pcm")) L.push("Paracetamol possible: level and NAC per protocol.");
        L.push("Peak " + x + "× ULN.");
        if (x >= 10 && g("event")) L.push("Pattern fits hypoxic hepatitis" + (g("ldh") || g("fall") ? " (supportive LDH/fall)." : ".") + " Treat underlying cause.");
        else if (x >= 10) L.push("No haemodynamic/hypoxic event: viral, drug, paracetamol, Budd-Chiari work-up.");
        else L.push("Below 10× ULN: other liver injury patterns more likely.");
        if (x >= 10 && g("event")) L.push("Mortality guide (cohort): " + (x > 20 ? "~55%" : "~44%") + "; > 5–10× ~33%.");
        if (g("inr")) L.push("INR/encephalopathy: acute liver failure pathway.");
        return L;
      });
    },
    chylecalc(el, U) {
      build(el, U, "Chylous ascites tool", [["tg", "Ascitic triglyceride (mg/dL)", "e.g. 350"], ["ptg", "Plasma triglyceride (mg/dL, 0 if unknown)", "e.g. 120"]], [["milky", "Milky appearance"], ["surg", "Recent abdominal surgery/trauma"], ["nodes", "Lymphadenopathy / mass on imaging"], ["tb", "Lymphocytic fluid, high ADA"], ["cirr", "Cirrhosis"]], (v, g) => {
        const t = v("tg"), p = v("ptg"), L = [];
        if (!n(t) || t < 0 || t > 20000 || !n(p) || p < 0 || p > 5000) return null;
        L.push(t > 200 ? "TG " + t + " mg/dL: chylous ascites." : t > 110 ? "TG " + t + " mg/dL: borderline (some use > 110)." : "TG " + t + " mg/dL: not chylous" + (g("milky") ? " — consider pseudochylous (infection/cancer)." : "."));
        if (p > 0 && t > 110) L.push("Ascites:plasma TG ratio " + (t / p).toFixed(1) + " (2–8 supports chyle).");
        if (t > 110) {
          const c = [g("surg") ? "post-surgical leak" : "", g("nodes") ? "lymphoma/malignancy (biopsy)" : "", g("tb") ? "tuberculosis" : "", g("cirr") ? "cirrhosis" : ""].filter(Boolean);
          L.push(c.length ? "Likely cause: " + c.join(", ") + "." : "Cause unclear: CT abdomen, cytology, lymphangiography.");
          L.push("High-protein low-fat MCT diet; octreotide; TPN if persistent.");
        }
        return L;
      });
    },
    monohtncalc(el, U) {
      build(el, U, "Monogenic hypertension tool", [["age", "Age at hypertension onset (years)", "e.g. 18"], ["k", "Serum potassium (mmol/L)", "e.g. 3.1"]], [["lowrenin", "Low/suppressed renin"], ["highaldo", "High aldosterone"], ["acid", "Metabolic acidosis (low bicarbonate)"], ["fam", "Family history early hypertension/stroke"], ["liq", "Liquorice intake"]], (v, g) => {
        const a = v("age"), k = v("k"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(k) || k < 1.5 || k > 9) return null;
        if (g("liq")) L.push("Liquorice: acquired AME — stop and recheck.");
        if (!g("lowrenin")) { L.push("Renin not low: monogenic low-renin forms unlikely; screen other secondary causes" + (a < 30 ? " (young onset)." : ".")); return L; }
        if (g("highaldo")) L.push("Low renin + high aldosterone: primary aldosteronism" + (a < 20 || g("fam") ? "; consider GRA (FH-I) — genetic test, glucocorticoid." : "."));
        else if (k < 3.5) L.push("Low renin, low aldosterone, K " + k + ": Liddle syndrome or AME — trial amiloride; urine steroid profile; genetics.");
        else if (k > 5.0 && g("acid")) L.push("Hyperkalaemia + acidosis, low renin: Gordon syndrome — thiazide.");
        else L.push("Low renin, normal electrolytes: monogenic forms still possible (often mild) — specialist/genetics.");
        if (g("fam")) L.push("Screen first-degree relatives.");
        return L;
      });
    }
  });
})();
