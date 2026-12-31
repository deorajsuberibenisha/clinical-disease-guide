/* N-381 calculators: pvicalc, pccalc, gsicalc, bccalc, ibmcalc. Sources on each page (EAST extremity arterial, EAST contusion/flail, gallstone ileus reviews, bone cyst reviews, IBM reviews). */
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
    pvicalc(el, U) {
      build(el, U, "Limb vascular injury", [["ankle", "Injured-limb ankle (or arm) systolic pressure (mmHg)", "e.g. 90"], ["brach", "Uninjured arm systolic pressure (mmHg)", "e.g. 120"], ["hrs", "Hours since injury (ischaemia time)", "e.g. 3"]], [["puls", "Pulsatile bleeding"], ["haem", "Expanding haematoma"], ["nopulse", "Absent distal pulse"], ["thrill", "Thrill or bruit"], ["isch", "Cold, pale, numb or weak limb"], ["fx", "Associated fracture/dislocation"], ["tq", "Tourniquet applied"]], (v, g) => {
        const a = v("ankle"), b = v("brach"), h = v("hrs"), L = [];
        if (!n(a) || a < 0 || a > 300 || !n(b) || b < 40 || b > 300 || !n(h) || h < 0 || h > 72) return null;
        const abi = Math.round(a / b * 100) / 100;
        const hard = g("puls") || g("haem") || g("nopulse") || g("thrill");
        if (g("puls")) L.push("Pulsatile bleeding: direct pressure; tourniquet if it fails (record time).");
        if (hard) L.push("Hard sign(s): immediate operative exploration/repair" + (g("fx") ? " — temporary shunt, stabilise fracture, then definitive repair." : "."));
        else L.push("Arterial pressure index " + abi + ": " + (abi <= 0.9 ? "≤ 0.9 — CT angiography and vascular surgery review." : "> 0.9 — low risk; serial pulse checks (normal index does not fully exclude injury)."));
        if (g("isch") || hard) L.push("Ischaemia time " + h + " h" + (h >= 6 ? ": beyond ~6 h — high risk of limb loss; fasciotomy at revascularisation." : h >= 4 ? ": approaching 6 h — urgent; plan fasciotomy." : ": restore flow as soon as possible."));
        if (g("tq")) L.push("Tourniquet: note time, convert to definitive control quickly (aim < 2 h).");
        L.push("Monitor K⁺, CK and urine after reperfusion; tetanus and antibiotics for open wounds.");
        return L;
      });
    },
    pccalc(el, U) {
      build(el, U, "Pulmonary contusion severity", [["pao2", "PaO₂ (kPa)", "e.g. 9"], ["fio2", "FiO₂ (%)", "e.g. 40"], ["ribs", "Number of rib fractures", "e.g. 4"], ["age", "Age (years)", "e.g. 55"]], [["flail", "Flail segment"], ["alert", "Alert and cooperative"], ["bilat", "Bilateral contusion"], ["fever", "Fever/purulent sputum after day 2"]], (v, g) => {
        const p = v("pao2"), f = v("fio2"), r = v("ribs"), a = v("age"), L = [];
        if (!n(p) || p < 2 || p > 80 || !n(f) || f < 21 || f > 100 || !n(r) || r < 0 || r > 24 || !n(a) || a < 0 || a > 110) return null;
        const pf = Math.round(p * 7.5 / (f / 100));
        L.push("PaO₂/FiO₂ ≈ " + pf + " mmHg (" + (pf < 100 ? "severe" : pf < 200 ? "moderate" : pf < 300 ? "mild" : "adequate") + " impairment).");
        if (pf < 200 || g("bilat") || g("flail") || (a >= 65 && r >= 2)) L.push("High risk: HDU/ICU monitoring.");
        if (pf < 300) L.push(g("alert") ? "Trial of high-flow oxygen or mask CPAP with regional analgesia." : "Not alert/cooperative: NIV unsafe — consider intubation with lung-protective ventilation and PEEP.");
        if (pf < 100) L.push("Severe hypoxaemia: intubation likely; lung-protective ventilation.");
        if (r >= 3 || g("flail")) L.push("Regional analgesia: epidural (preferred) or paravertebral/serratus block.");
        else L.push("Multimodal analgesia: paracetamol, NSAID if safe, opioid/ketamine as needed.");
        L.push("Resuscitate to perfusion, then avoid excess fluid; no steroids; physiotherapy and incentive spirometry.");
        if (g("fever")) L.push("Fever/purulent sputum: pneumonia — cultures and antibiotics (no routine prophylaxis).");
        return L;
      });
    },
    gsicalc(el, U) {
      build(el, U, "Gallstone ileus operation choice", [["age", "Age (years)", "e.g. 82"], ["asa", "ASA grade (1–5)", "e.g. 3"], ["stone", "Stone size on CT (mm)", "e.g. 30"]], [["rigler", "Pneumobilia + SBO + ectopic stone on CT"], ["gastric", "Stone in duodenum/stomach causing gastric outlet obstruction"], ["chole", "Active cholecystitis or residual gallbladder stones"], ["perf", "Perforation/peritonitis"], ["second", "Second stone seen in bowel"]], (v, g) => {
        const a = v("age"), s = v("asa"), d = v("stone"), L = [];
        if (!n(a) || a < 18 || a > 110 || !n(s) || s < 1 || s > 5 || Math.round(s) !== s || !n(d) || d < 0 || d > 100) return null;
        if (!g("rigler") && !g("gastric")) L.push("CT findings not typical: consider other causes of obstruction.");
        if (g("gastric")) L.push("Bouveret syndrome: endoscopic extraction/lithotripsy first; surgery if fails.");
        L.push("Resuscitate: NG decompression, IV fluids, correct electrolytes, antibiotics.");
        if (g("perf")) L.push("Perforation: laparotomy with resection as needed.");
        if (g("rigler")) {
          const fit = a < 70 && s <= 2 && !g("perf");
          L.push(fit && g("chole") ? "Fit patient with ongoing gallbladder disease: one-stage enterolithotomy + cholecystectomy/fistula repair can be considered." : "Enterolithotomy alone (proximal enterotomy) — recommended for most (elderly/comorbid); fistula left or delayed cholecystectomy if symptoms.");
          L.push("Run the whole bowel for further stones" + (g("second") ? " (second stone present — remove)." : "."));
          if (d > 0 && d < 20) L.push("Stone " + d + " mm: smaller stones may pass — but obstruction on CT still usually needs surgery.");
        }
        L.push("Recurrence after enterolithotomy ≈ 5–8%.");
        return L;
      });
    },
    bccalc(el, U) {
      build(el, U, "Bone cyst in child", [["age", "Age (years)", "e.g. 9"], ["pct", "Cyst width as % of bone diameter", "e.g. 70"]], [["central", "Central metaphyseal, thin cortex, no expansion beyond bone"], ["fallen", "Fallen fragment sign"], ["expans", "Eccentric expansile 'blown-out' lesion"], ["fluid", "Fluid–fluid levels on MRI"], ["fx", "Pathological fracture"], ["femur", "Proximal femur location"], ["pain", "Pain without fracture"], ["aggr", "Cortical destruction/soft tissue mass"]], (v, g) => {
        const a = v("age"), p = v("pct"), L = [];
        if (!n(a) || a < 0 || a > 25 || !n(p) || p < 0 || p > 100) return null;
        if (g("aggr")) { L.push("Aggressive features: urgent MRI and biopsy at bone tumour centre (exclude osteosarcoma/Ewing)."); return L; }
        const abc = g("expans") || g("fluid");
        if (abc) {
          L.push("Features of aneurysmal bone cyst: MRI and biopsy (exclude telangiectatic osteosarcoma).");
          L.push("Treatment: curettage + adjuvant + graft, or sclerotherapy; embolisation for spine/pelvis.");
        } else if (g("central") || g("fallen")) {
          L.push("Likely simple (unicameral) bone cyst" + (g("fallen") ? " (fallen fragment is diagnostic)." : "."));
          if (g("femur")) L.push("Proximal femur: orthopaedic referral — fixation to prevent fracture/deformity.");
          else if (g("fx")) L.push("Fracture: immobilise (sling for humerus), let heal; reassess cyst at 6–8 weeks.");
          else if (p >= 85 || g("pain")) L.push("Large/symptomatic: fracture risk — injection (steroid/marrow), flexible nails or decompression.");
          else L.push("Small asymptomatic: observe with X-rays every 3–6 months.");
        } else L.push("Indeterminate lesion: MRI and orthopaedic review.");
        if (a >= 16 && !abc) L.push("Near skeletal maturity: simple cysts tend to become inactive.");
        return L;
      });
    },
    ibmcalc(el, U) {
      build(el, U, "Inclusion body myositis likelihood", [["age", "Age at onset (years)", "e.g. 62"], ["mo", "Duration of symptoms (months)", "e.g. 24"], ["ck", "CK (× upper limit of normal)", "e.g. 4"]], [["finger", "Finger flexor weakness > shoulder abductor weakness"], ["quad", "Knee extension weakness ≥ hip flexion weakness"], ["asym", "Asymmetric"], ["dysph", "Dysphagia"], ["cn1a", "Anti-cN1A positive"], ["biopsy", "Biopsy: rimmed vacuoles/protein aggregates with endomysial inflammation"], ["steroid", "No response to steroids"], ["statin", "On a statin"]], (v, g) => {
        const a = v("age"), m = v("mo"), c = v("ck"), L = [];
        if (!n(a) || a < 18 || a > 100 || !n(m) || m < 0 || m > 600 || !n(c) || c < 0 || c > 200) return null;
        const clin = a > 45 && m > 12 && c <= 15 && g("finger") && g("quad");
        if (clin && g("biopsy")) L.push("Meets clinicopathological IBM pattern.");
        else if (clin) L.push("Clinically defined IBM pattern — confirm with MRI and muscle biopsy" + (g("cn1a") ? " (anti-cN1A supports)." : "."));
        else if (g("finger") || g("quad")) L.push("Partial features: " + [a <= 45 ? "onset ≤ 45" : "", m <= 12 ? "duration ≤ 12 months" : "", c > 15 ? "CK > 15×" : ""].filter(Boolean).join(", ") + (a <= 45 || m <= 12 || c > 15 ? " — consider polymyositis/IMNM/dystrophy." : " — check both finger flexor and quadriceps pattern."));
        else L.push("Pattern not typical of IBM.");
        if (c > 15) L.push("CK > 15×: think necrotising myopathy (check HMGCR/SRP antibodies)" + (g("statin") ? " — statin exposure: anti-HMGCR." : "."));
        if (g("steroid") && clin) L.push("Steroid-unresponsive: consistent with IBM — avoid long-term immunosuppression.");
        if (g("dysph")) L.push("Dysphagia: speech and language therapy; dilatation or cricopharyngeal myotomy if severe.");
        L.push("Exercise, physiotherapy, falls prevention, orthoses and walking aids.");
        return L;
      });
    }
  });
})();
