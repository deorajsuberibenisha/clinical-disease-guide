/* N-424 calculators: kalcalc, carncalc, dentcalc, tbmncalc, srdcalc */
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
    kalcalc(el, U) {
      build(el, U, "Kallmann / CHH vs constitutional delay", [["age", "Age (years)", "e.g. 15"], ["tv", "Testicular volume (mL; 0 if female)", "e.g. 3"]], [["anos", "Reduced/absent smell"], ["micro", "Micropenis/cryptorchidism history"], ["lowlh", "Low sex steroid with low/normal LH, FSH"], ["fam", "Family history of late bloomers"], ["other", "Other pituitary hormone deficits/headache/visual loss"], ["red", "Cleft, renal agenesis, mirror movements, hearing loss"]], (v, g) => {
        const a = v("age"), t = v("tv"), L = [];
        if (!n(a) || a < 0 || a > 60 || !n(t) || t < 0 || t > 40) return null;
        if (g("other")) { L.push("Other pituitary deficits/mass symptoms: MRI urgently — acquired hypopituitarism/tumour."); return L; }
        let s = 0; if (g("anos")) s += 2; if (g("micro")) s += 2; if (g("red")) s += 1; if (t > 0 && t < 3 && a >= 14) s += 1;
        if (!g("lowlh")) L.push("Check LH, FSH, testosterone/oestradiol, inhibin B, prolactin, TFTs, bone age.");
        L.push(s >= 2 ? "Red flags present (score " + s + "): CHH/Kallmann likely — MRI, genetics, smell test." : g("fam") ? "Few red flags, family history: constitutional delay more likely — monitor, short low-dose sex steroid course possible." : "Indeterminate: follow growth/testicular volume every 6 months.");
        if (g("anos") && g("lowlh")) L.push("Hypogonadotropic + anosmia = Kallmann syndrome.");
        if (a >= 14) L.push("Offer puberty induction (sex steroids); gonadotropins later for fertility.");
        return L;
      });
    },
    carncalc(el, U) {
      build(el, U, "Carney complex criteria", [["age", "Age (years)", "e.g. 20"]], [["pig", "Spotty pigmentation (lips, eyelids, genitals)"], ["cmyx", "Cardiac myxoma"], ["smyx", "Cutaneous/mucosal myxoma"], ["ppnad", "PPNAD/ACTH-independent Cushing"], ["acro", "Acromegaly (GH adenoma)"], ["lccsct", "Large-cell calcifying Sertoli cell tumour"], ["prk", "PRKAR1A pathogenic variant"], ["rel", "Affected first-degree relative"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 100) return null;
        const maj = ["pig", "cmyx", "smyx", "ppnad", "acro", "lccsct", "prk"].filter(k => g(k)).length;
        const dx = maj >= 2 || (maj >= 1 && g("rel"));
        L.push(dx ? "Meets Carney complex criteria (" + maj + " major" + (g("rel") ? " + affected relative" : "") + ")." : "Criteria not met (" + maj + " major).");
        if (g("cmyx")) L.push("Cardiac myxoma: urgent surgical excision; echo twice yearly afterwards.");
        if (dx) L.push("Surveillance: annual echo, urinary free cortisol, IGF-1, testicular/thyroid ultrasound; cascade family testing.");
        else if (maj >= 1) L.push("Consider PRKAR1A testing.");
        return L;
      });
    },
    dentcalc(el, U) {
      build(el, U, "Dent disease", [["uca", "Urine calcium:creatinine (mmol/mmol)", "e.g. 0.9"], ["egfr", "eGFR (mL/min/1.73m²)", "e.g. 85"]], [["lmw", "Very high beta-2/alpha-1 microglobulin or RBP"], ["male", "Male"], ["nc", "Nephrocalcinosis/stones"], ["alb", "Albumin is main urine protein"], ["rick", "Rickets/low phosphate"], ["eye", "Cataracts/developmental delay"]], (v, g) => {
        const u = v("uca"), e = v("egfr"), L = [];
        if (!n(u) || u < 0 || u > 10 || !n(e) || e < 1 || e > 200) return null;
        if (g("alb") && !g("lmw")) { L.push("Albumin-dominant proteinuria: glomerular disease pathway."); return L; }
        const hc = u > 0.6;
        const feat = [g("lmw"), hc, g("nc")].filter(Boolean).length;
        L.push(feat >= 3 ? "Triad present: Dent disease very likely — CLCN5/OCRL genetics." : feat === 2 ? "Two features: Dent disease possible — LMW protein, genetics." : "Few features: consider idiopathic hypercalciuria or other tubulopathy.");
        if (!g("male") && feat >= 2) L.push("Female: may be carrier with mild disease.");
        if (hc) L.push("Hypercalciuria (" + u + "): fluids, low-salt diet, thiazide with potassium monitoring.");
        if (g("rick")) L.push("Rickets: phosphate ± cautious calcitriol.");
        if (g("eye")) L.push("Cataract/delay: consider Dent-2/Lowe (OCRL).");
        L.push(e < 60 ? "eGFR " + e + ": CKD care, nephrology." : "Monitor eGFR yearly.");
        L.push("Avoid steroids/immunosuppression for proteinuria.");
        return L;
      });
    },
    tbmncalc(el, U) {
      build(el, U, "Thin basement membrane nephropathy", [["acr", "Urine ACR (mg/mmol)", "e.g. 2"], ["egfr", "eGFR (mL/min/1.73m²)", "e.g. 95"], ["age", "Age (years)", "e.g. 30"]], [["fam", "Family history of haematuria"], ["htn", "Hypertension"], ["vis", "Visible haematuria"], ["hear", "Hearing loss/eye changes"], ["smoke", "Smoker"]], (v, g) => {
        const r = v("acr"), e = v("egfr"), a = v("age"), L = [];
        if (!n(r) || r < 0 || r > 1000 || !n(e) || e < 1 || e > 200 || !n(a) || a < 0 || a > 110) return null;
        if (g("vis") && (a >= 40 || g("smoke"))) L.push("Visible haematuria, age ≥ 40/smoker: urology (cystoscopy, imaging).");
        if (g("hear")) L.push("Hearing/eye changes: consider X-linked or autosomal recessive Alport — genetics.");
        if (r >= 3 || g("htn")) L.push("Proteinuria (ACR " + r + ") or hypertension: start ACE inhibitor/ARB; nephrology.");
        else L.push("Isolated haematuria" + (g("fam") ? " with family history" : "") + ": TBMN likely — yearly BP, ACR, eGFR.");
        if (e < 60) L.push("eGFR " + e + ": CKD — nephrology review, consider biopsy/genetics.");
        L.push("Avoid NSAIDs; screen relatives with urinalysis.");
        return L;
      });
    },
    srdcalc(el, U) {
      build(el, U, "5-alpha-reductase deficiency", [["t", "Testosterone (nmol/L)", "e.g. 8"], ["dht", "DHT (nmol/L)", "e.g. 0.4"]], [["xy", "46,XY karyotype"], ["hcg", "Values after hCG stimulation"], ["gyn", "Breast development at puberty"], ["salt", "Salt wasting/high 17-OHP"], ["mull", "Müllerian structures (uterus) present"]], (v, g) => {
        const t = v("t"), d = v("dht"), L = [];
        if (!n(t) || t <= 0 || t > 100 || !n(d) || d <= 0 || d > 50) return null;
        if (g("salt")) { L.push("Salt wasting/high 17-OHP: congenital adrenal hyperplasia — urgent treatment."); return L; }
        if (g("mull")) L.push("Müllerian structures: suggests gonadal dysgenesis rather than 5-ARD.");
        const r = t / d;
        L.push("Testosterone:DHT ratio " + r.toFixed(1) + (r > (g("hcg") ? 18 : 10) ? " — raised: supports 5-alpha-reductase-2 deficiency; confirm SRD5A2." : " — not clearly raised."));
        if (g("gyn")) L.push("Breast development favours partial androgen insensitivity (AR testing).");
        if (!g("xy")) L.push("Obtain karyotype.");
        L.push("Refer to DSD multidisciplinary team; avoid irreversible surgery early.");
        return L;
      });
    }
  });
})();
