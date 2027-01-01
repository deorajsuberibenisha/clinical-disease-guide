/* N-443 calculators: proteuscalc, clovescalc, pwscalc, khecalc, enscalc */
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
    proteuscalc(el, U) {
      build(el, U, "Proteus syndrome", [["age", "Age (years)", "e.g. 6"], ["score", "Clinical criteria score", "e.g. 12"]], [["mosaic", "Mosaic distribution of lesions"], ["sporadic", "Sporadic occurrence"], ["progress", "Progressive course"], ["cerebriform", "Cerebriform connective tissue naevus"], ["akt1", "Mosaic AKT1 variant found"], ["surgery", "Surgery planned"]], (v, g) => {
        const a = v("age"), s = v("score"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(s) || s < 0 || s > 60) return null;
        const gen = g("mosaic") && g("sporadic") && g("progress");
        L.push(gen ? "All three general criteria present: mosaic distribution, sporadic occurrence and a progressive course." : "The three general criteria are NOT all met. A child with stable, non-progressive asymmetry almost certainly has another condition — the overgrowth here is absent or minimal at birth and accelerates through childhood.");
        if (g("cerebriform")) L.push("Cerebriform connective tissue naevus: the most specific sign, worth five points among the positive criteria.");
        const need = g("akt1") ? 10 : 15;
        L.push("Score " + s + " against a threshold of " + need + " points (" + (g("akt1") ? "with" : "without") + " a mosaic AKT1 variant).");
        if (gen && s >= need) L.push("Criteria met for Proteus syndrome.");
        else if (g("akt1") && s >= 2 && s < 10) L.push("A score of 2 to 9 with a mosaic AKT1 variant places this in the AKT1-related overgrowth spectrum rather than Proteus syndrome itself.");
        else L.push("Criteria not met: reconsider PIK3CA-related overgrowth, Klippel-Trenaunay syndrome and PTEN hamartoma syndrome.");
        if (!g("akt1")) L.push("Sequence AFFECTED TISSUE, not blood alone — the variant is mosaic and sample choice determines detection.");
        L.push("THROMBOSIS: pulmonary embolism is a common cause of death. Assess every new breathlessness or leg swelling urgently.");
        if (g("surgery")) L.push("Surgery planned: make an explicit thromboprophylaxis plan, including for minor procedures.");
        if (a < 14) L.push("Aged " + a + " years: discuss epiphysiodesis timing to limit limb length discrepancy before deformity becomes fixed.");
        else L.push("Aged " + a + " years: focus on function, thrombosis prevention and psychological support.");
        return L;
      });
    },
    clovescalc(el, U) {
      build(el, U, "CLOVES syndrome", [["age", "Age (years)", "e.g. 4"], ["wt", "Weight (kg)", "e.g. 16"]], [["mass", "Truncal fatty mass present from birth"], ["feet", "Wide feet with sandal gap or macrodactyly"], ["spine", "Whole-spine MRI done"], ["surg", "Surgery or central line planned"], ["pik3ca", "PIK3CA variant confirmed in affected tissue"], ["scoli", "Scoliosis"]], (v, g) => {
        const a = v("age"), w = v("wt"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(w) || w <= 0 || w > 250) return null;
        if (g("mass")) L.push("A truncal lipomatous mass present from birth is the key distinction from Proteus syndrome, in which the child looks normal at birth.");
        if (g("feet")) L.push("Wide splayed feet with a deep sandal gap and large first toes, or macrodactyly, complete the classic picture.");
        L.push(g("spine") ? "Whole-spine MRI done: review specifically for paraspinal fast-flow lesions, which can cause cord infarction." : "IMAGE THE WHOLE SPINE: paraspinal arteriovenous malformations cause spinal cord infarction and are part of the first assessment, not an afterthought.");
        L.push(g("pik3ca") ? "PIK3CA variant confirmed in affected tissue: targeted therapy is an option." : "Sequence AFFECTED TISSUE with a deep or targeted method — the mosaic variant is often undetectable in blood.");
        if (g("surg")) L.push("Surgery or a central line planned: large dilated truncal veins make pulmonary embolism a real risk. Obtain haematology input and an anticoagulation plan first.");
        if (a >= 2) L.push("Aged " + a + " years: alpelisib is given at 50 mg once daily for ages 2 to under 18 in the licensed setting, reducing overgrowth, vascular lesions and functional complications; its effect on neurological features is unclear. Sirolimus is the alternative.");
        else L.push("Under 2 years: sirolimus is the usual drug option; alpelisib licensing starts at age 2.");
        if (g("scoli")) L.push("Scoliosis: orthopaedic review with serial radiographs and limb length measurement.");
        L.push("Care is multidisciplinary: debulking where function is threatened, sclerotherapy or laser by lesion type, and lymphatic malformation management by a vascular anomalies team.");
        return L;
      });
    },
    pwscalc(el, U) {
      build(el, U, "Parkes Weber syndrome", [["diff", "Limb circumference difference (cm)", "e.g. 4"], ["hr", "Heart rate (beats/min)", "e.g. 130"], ["len", "Leg length difference (cm)", "e.g. 2"]], [["warm", "Limb warm to touch"], ["thrill", "Palpable thrill"], ["bruit", "Audible bruit"], ["echo", "Echocardiogram done"], ["ulcer", "Ulceration or bleeding"], ["rasa1", "RASA1 variant found"]], (v, g) => {
        const d = v("diff"), hr = v("hr"), len = v("len"), L = [];
        if (!n(d) || d < 0 || d > 60 || !n(hr) || hr < 0 || hr > 300 || !n(len) || len < 0 || len > 30) return null;
        const fast = (g("warm") ? 1 : 0) + (g("thrill") ? 1 : 0) + (g("bruit") ? 1 : 0);
        if (fast >= 2) L.push(fast + " of three fast-flow signs present (warmth, thrill, bruit): this is Parkes Weber syndrome, NOT Klippel-Trenaunay syndrome. Compression stockings and sclerotherapy used for low-flow disease are wrong here and may be harmful.");
        else L.push("Fewer than two fast-flow signs: palpate carefully for a thrill and auscultate the whole limb before settling on a low-flow diagnosis. Duplex ultrasound decides it.");
        L.push("Limb circumference difference " + d + " cm and leg length difference " + len + " cm: record both serially, since overgrowth progresses through childhood.");
        if (len >= 2) L.push("Leg length difference of " + len + " cm warrants orthopaedic review for epiphysiodesis or shoe raise.");
        if (hr > 120) L.push("Heart rate " + hr + "/min: with a large shunt this may be early high-output failure. Assess cardiac output.");
        L.push(g("echo") ? "Echocardiogram done: repeat it serially with cardiac output assessment — the heart carries the shunt silently for years before it fails, so one normal scan is not reassurance." : "Arrange echocardiography with cardiac output assessment now, and plan to repeat it as the child grows.");
        if (g("ulcer")) L.push("Ulceration or bleeding: wound care, and consider staged embolisation of dominant feeders by an experienced interventional radiologist.");
        if (g("rasa1")) L.push("RASA1 variant found: image the brain and spine, since intracranial and spinal arteriovenous malformations occur in this family of disorders.");
        L.push("Treatment is staged transarterial embolisation plus heart failure management; the lesion is diffuse and cannot be cured, and amputation is reserved for an unsalvageable painful ulcerated limb.");
        return L;
      });
    },
    khecalc(el, U) {
      build(el, U, "Kaposiform haemangioendothelioma", [["plt", "Platelet count (x10^9/L)", "e.g. 18"], ["fib", "Fibrinogen (g/L)", "e.g. 0.8"], ["size", "Lesion largest diameter (cm)", "e.g. 9"]], [["bleed", "Active bleeding"], ["proc", "Procedure planned"], ["compress", "Vital structure compressed"], ["sir", "On sirolimus"], ["prop", "On propranolol"], ["haem", "Haematologist involved"]], (v, g) => {
        const p = v("plt"), f = v("fib"), s = v("size"), L = [];
        if (!n(p) || p < 0 || p > 2000 || !n(f) || f < 0 || f > 20 || !n(s) || s < 0 || s > 100) return null;
        if (p < 50 && f < 1.5) L.push("Platelets " + p + " x10^9/L with fibrinogen " + f + " g/L: the Kasabach-Merritt phenomenon, a consumptive coagulopathy within the lesion, not a primary marrow or immune problem.");
        else L.push("Platelets " + p + " and fibrinogen " + f + ": recheck with D-dimer; the coagulopathy can develop as the lesion grows.");
        if (p < 50) L.push((g("bleed") || g("proc")) ? "Platelet transfusion is justified here because there is active bleeding or an imminent procedure." : "DO NOT transfuse platelets for the number alone — they are consumed within the lesion and transfusion enlarges it and worsens the coagulopathy.");
        L.push("Lesion " + s + " cm: a firm, violaceous, indurated painful mass crossing tissue planes. It is not an infantile haemangioma and will not involute.");
        if (g("prop")) L.push("STOP relying on propranolol: it works for infantile haemangioma and does not work here.");
        L.push(g("sir") ? "On sirolimus: target a trough of 5-10 ng/mL, combined with corticosteroids as first-line therapy." : "Start sirolimus with corticosteroids as first-line treatment, targeting a sirolimus trough of 5-10 ng/mL.");
        if (g("compress")) L.push("Vital structure compressed: add vincristine as second-line or additive therapy; cyclophosphamide or other chemotherapy is third line.");
        if (!g("haem")) L.push("Involve a haematologist in supportive treatment of the coagulopathy.");
        L.push("Surgery only where complete resection without mutilation is feasible. Expect a residual fibrotic plaque with pain and stiffness rather than disappearance.");
        return L;
      });
    },
    enscalc(el, U) {
      build(el, U, "Epidermal naevus syndrome", [["phos", "Serum phosphate (mmol/L)", "e.g. 0.7"], ["alp", "Alkaline phosphatase (U/L)", "e.g. 600"], ["age", "Age (years)", "e.g. 5"]], [["face", "Naevus on scalp or face"], ["seiz", "Seizures"], ["eye", "Ocular lesion on the same side"], ["bone", "Bone pain, bowing or fractures"], ["mri", "Brain MRI done"], ["excision", "Excision requested to treat the rickets"]], (v, g) => {
        const p = v("phos"), alp = v("alp"), a = v("age"), L = [];
        if (!n(p) || p < 0 || p > 5 || !n(alp) || alp < 0 || alp > 5000 || !n(a) || a < 0 || a > 120) return null;
        if (p < 1.0) L.push("Serum phosphate " + p + " mmol/L is low: this is FGF23-mediated renal phosphate wasting from the lesional tissue and is the association most often missed, because it can appear years after the skin lesion.");
        else L.push("Serum phosphate " + p + " mmol/L: normal today, but recheck periodically — phosphate wasting appears late.");
        if (alp > 400) L.push("Alkaline phosphatase " + alp + " U/L raised: consistent with rickets. Check renal phosphate handling and FGF23 where available.");
        if (p < 1.0 || g("bone")) L.push("Treat with oral phosphate and active vitamin D, or burosumab where available.");
        if (g("excision")) L.push("Excising the naevus does NOT reliably correct the phosphate loss: excise for symptoms or cosmesis, and treat the rickets medically regardless.");
        if (g("face")) L.push("A scalp or facial naevus carries the highest neurological risk: cortical malformations including hemimegalencephaly, drug-resistant focal seizures and developmental delay.");
        if (g("seiz")) L.push(g("mri") ? "Seizures with imaging done: if focal and drug-resistant with a cortical malformation, assess for epilepsy surgery." : "Seizures: arrange MRI brain and EEG.");
        if (g("eye")) L.push("Ipsilateral ocular lesions such as lipodermoids, colobomas and choristomas are typical — ophthalmology review.");
        if (a >= 16) L.push("Aged " + a + " years: follow the naevus for benign and rarely malignant tumours, and continue bone care.");
        else L.push("Aged " + a + " years: 6-12-monthly review of phosphate, growth, seizures and skin.");
        return L;
      });
    }
  });
})();
