/* N-318 calculators: mullcalc, sscholcalc, pficcalc, hcacalc, mvtcalc. Sources on each page (ASRM 2021, SSC-CIP reviews, PFIC reviews/NICE, EASL benign liver tumours 2016, ESVS 2017/SVT reviews). */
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
    mullcalc(el, U) {
      build(el, U, "Müllerian anomaly tool", [["age", "Age (years)", "e.g. 16"]], [["amen", "Primary amenorrhoea"], ["breast", "Normal breast development"], ["nouterus", "No uterus on imaging"], ["pain", "Cyclic pelvic pain / mass"], ["loss", "Recurrent pregnancy loss"], ["septate", "Septate uterus on 3D US/MRI"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 5 || a > 60) return null;
        if (g("amen") && g("breast") && g("nouterus")) L.push("Absent uterus + normal puberty: karyotype (MRKH 46,XX vs androgen insensitivity 46,XY); dilators first-line for MRKH; psychological support.");
        else if (g("amen") && !g("breast")) L.push("Absent breast development: hormonal workup (FSH/LH, karyotype) — not primarily Müllerian.");
        if (g("pain")) L.push("Cyclic pain: suspect outflow obstruction (imperforate hymen, transverse septum, OHVIRA) — urgent MRI and gynaecology.");
        if (g("septate") && g("loss")) L.push("Septate uterus + recurrent loss: discuss hysteroscopic septum resection.");
        else if (g("loss")) L.push("Recurrent loss: 3D US to assess uterine shape.");
        L.push("Image kidneys (renal anomalies common).");
        return L;
      });
    },
    sscholcalc(el, U) {
      build(el, U, "SSC tool", [["alp", "ALP (× upper limit normal)", "e.g. 4"], ["bili", "Bilirubin (µmol/L)", "e.g. 60"]], [["icu", "Recent ICU stay / shock / sepsis"], ["mrcp", "Strictures/beading on MRCP"], ["casts", "Biliary casts"], ["igg4", "Raised IgG4 / other organ involvement"], ["hiv", "HIV with low CD4"], ["fever", "Fever / cholangitis"]], (v, g) => {
        const a = v("alp"), b = v("bili"), L = [];
        if (!n(a) || a < 0 || a > 50 || !n(b) || b < 0 || b > 900) return null;
        if (a >= 2 && !g("mrcp")) L.push("Cholestatic pattern (ALP " + a + "× ULN): ultrasound + MRCP.");
        if (g("igg4")) L.push("Consider IgG4-related cholangitis: steroid-responsive — specialist.");
        if (g("hiv")) L.push("Consider AIDS cholangiopathy: stool/biopsy for opportunistic infection.");
        if (g("mrcp") && g("icu")) L.push("Pattern of SSC in critically ill patients" + (g("casts") ? " with casts — ERCP cast removal." : "."));
        if (g("fever")) L.push("Cholangitis: cultures, antibiotics, drainage.");
        if (g("mrcp") && (b > 50 || g("casts"))) L.push("Progressive disease: early liver transplant referral.");
        return L;
      });
    },
    pficcalc(el, U) {
      build(el, U, "PFIC tool", [["age", "Age (months)", "e.g. 4"], ["ggt", "GGT (U/L)", "e.g. 30"], ["bili", "Conjugated bilirubin (µmol/L)", "e.g. 80"]], [["itch", "Severe pruritus"], ["inr", "INR raised"], ["diarr", "Diarrhoea / deafness / pancreatitis"], ["afp", "Raised AFP / liver nodule"]], (v, g) => {
        const a = v("age"), gg = v("ggt"), b = v("bili"), L = [];
        if (!n(a) || a < 0 || a > 240 || !n(gg) || gg < 0 || gg > 3000 || !n(b) || b < 0 || b > 800) return null;
        if (b < 17) { L.push("No conjugated hyperbilirubinaemia; PFIC less likely (except some PFIC3)."); }
        if (b >= 17) L.push(gg < 100 ? "Cholestasis with low/normal GGT: suspect PFIC1/2 (or 4–6) — genetic panel." : "High-GGT cholestasis: exclude biliary atresia/Alagille; consider PFIC3 (ABCB4).");
        if (a < 6 && b >= 17) L.push("Infant: exclude biliary atresia urgently.");
        if (g("inr")) L.push("Raised INR: IV vitamin K now.");
        L.push("Fat-soluble vitamins, MCT-rich feeds.");
        if (g("itch")) L.push("Pruritus: UDCA, rifampicin, cholestyramine; IBAT inhibitor (odevixibat/maralixibat); diversion if refractory.");
        if (g("diarr")) L.push("Extrahepatic features suggest PFIC1 (persist after transplant).");
        if (g("afp")) L.push("AFP/nodule: HCC imaging (BSEP deficiency risk).");
        return L;
      });
    },
    hcacalc(el, U) {
      build(el, U, "Hepatocellular adenoma tool", [["size", "Size (cm)", "e.g. 4"], ["months", "Months since stopping OCP", "e.g. 6"]], [["male", "Male"], ["bcat", "β-catenin mutated / atypical"], ["ocp", "Still on oestrogen"], ["bleed", "Acute pain / haemorrhage"], ["preg", "Pregnant or planning"]], (v, g) => {
        const s = v("size"), m = v("months"), L = [];
        if (!n(s) || s <= 0 || s > 40 || !n(m) || m < 0 || m > 600) return null;
        if (g("bleed")) { L.push("Haemorrhage: resuscitate, CT; transarterial embolisation; delayed resection."); return L; }
        if (g("ocp")) L.push("Stop oestrogen; weight loss; non-hormonal contraception.");
        if (g("male") || g("bcat")) L.push((g("male") ? "Male" : "β-catenin") + ": resection recommended regardless of size.");
        else if (s >= 5 && m >= 6) L.push(s + " cm persisting ≥ 6 months after lifestyle change: resection.");
        else if (s >= 5) L.push(s + " cm: re-image at 6 months after stopping OCP/weight loss; resect if ≥ 5 cm.");
        else L.push("< 5 cm: MRI surveillance (6 months, then yearly).");
        if (g("preg")) L.push("Pregnancy: US monitoring; consider resection of large adenoma beforehand.");
        return L;
      });
    },
    mvtcalc(el, U) {
      build(el, U, "MVT tool", [["lact", "Lactate (mmol/L)", "e.g. 1.8"]], [["ct", "SMV thrombus on venous-phase CT"], ["perit", "Peritonitis"], ["infarct", "Bowel infarction on CT"], ["worse", "Worsening despite heparin"], ["transient", "Transient trigger (surgery, pancreatitis, OCP)"], ["persist", "Persistent risk (MPN, thrombophilia, cancer)"]], (v, g) => {
        const l = v("lact"), L = [];
        if (!n(l) || l < 0 || l > 30) return null;
        if (!g("ct")) { L.push("Suspect MVT: CT in portal venous phase."); return L; }
        L.push("Start therapeutic heparin now.");
        if (g("perit") || g("infarct") || l > 4) L.push("Peritonitis/infarction/high lactate: laparotomy, resect non-viable bowel, second look.");
        else if (g("worse")) L.push("Progressing despite heparin: thrombolysis/thrombectomy (IR).");
        else L.push("No infarction: anticoagulation, serial exam.");
        L.push("Screen JAK2 V617F and thrombophilia; assess for cirrhosis/malignancy.");
        L.push(g("persist") ? "Persistent risk: long-term anticoagulation." : g("transient") ? "Transient trigger: anticoagulate 3–6 months." : "Unprovoked: at least 3–6 months, consider extended.");
        return L;
      });
    }
  });
})();
