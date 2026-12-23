/* N-237 calculators: periopacalc, sickcalc, dccalc, shycalc, cvrcalc. Sources on each page: ACCP 2022 periop antithrombotic; SADMANS/steroid sick day leaflets; NICE NG27; ETA 2015; WHO 2019 CVD risk charts (approximate bands only). */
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
    periopacalc(el, U) {
      build(el, U, "Periprocedural antithrombotic plan", [["crcl", "Creatinine clearance (mL/min)", "e.g. 60"], ["inr", "Latest INR (warfarin)", "e.g. 2.5"]], [["warf", "Warfarin"], ["doac", "Apixaban/rivaroxaban/edoxaban"], ["dabi", "Dabigatran"], ["p2y", "Clopidogrel/ticagrelor"], ["minimal", "Minimal-bleed procedure (dental, cataract, minor skin)"], ["high", "High-bleed procedure or neuraxial anaesthesia"], ["vhigh", "Very high thrombotic risk (mechanical mitral valve, stroke/VTE < 3 months)"], ["stent", "Coronary stent < 6 months"]], (v, g) => {
        const c = v("crcl"), inr = v("inr"), L = [];
        if (!n(c) || c < 0 || c > 250 || (n(inr) && (inr < 0.5 || inr > 15))) return null;
        if (!g("warf") && !g("doac") && !g("dabi") && !g("p2y")) { L.push("Tick the antithrombotic(s) the patient takes."); return L; }
        if (g("minimal")) { L.push("Minimal-bleed procedure: CONTINUE anticoagulant/antiplatelet (local haemostasis; warfarin — check INR in range)."); return L; }
        if (g("warf")) {
          L.push("Warfarin: stop 5 days before; INR day before (< 1.5; oral vitamin K 1–2 mg if higher)" + (n(inr) && inr > 3 ? " — current INR " + inr + " high." : ".") + " Restart evening of/day after surgery.");
          L.push(g("vhigh") ? "Very high thrombotic risk: LMWH bridging (therapeutic enoxaparin from day −3, last dose 24 h pre-op; restart 48–72 h after high-bleed surgery)." : "No bridging (BRIDGE trial).");
        }
        if (g("doac")) L.push("Factor Xa inhibitor: omit " + (g("high") ? "2 days" : "1 day") + " before; resume " + (g("high") ? "48–72 h" : "24 h") + " after. No bridging.");
        if (g("dabi")) { const d = c >= 50 ? (g("high") ? 2 : 1) : (g("high") ? 4 : 2); L.push("Dabigatran (CrCl " + c + "): omit " + d + " day(s) before; resume " + (g("high") ? "48–72 h" : "24 h") + " after."); }
        if (g("p2y")) L.push(g("stent") ? "Stent < 6 months: defer elective surgery; if unavoidable, continue aspirin, discuss P2Y12 with cardiology." : "Clopidogrel/ticagrelor: stop 5 days before (prasugrel 7); continue aspirin if prescribed.");
        L.push("VTE prophylaxis post-op until full anticoagulation resumed.");
        return L;
      });
    },
    sickcalc(el, U) {
      build(el, U, "Sick day advice", [["pred", "Daily prednisolone dose (mg) if on steroids", "e.g. 10"], ["glu", "Glucose (mmol/L) if diabetic", "e.g. 15"], ["ket", "Blood ketones (mmol/L) if known", "e.g. 0.8"]], [["unable", "Unable to eat/drink normally (vomiting, diarrhoea)"], ["sadmans", "Takes metformin/SU/ACEi/ARB/diuretic/NSAID/SGLT2i"], ["insulin", "On insulin"], ["t1", "Type 1 diabetes"], ["ai", "Adrenal insufficiency / long-term steroids"], ["fever", "Fever or illness needing bed rest/antibiotics"], ["vomitsteroid", "Vomiting — cannot keep steroid tablets down"], ["lith", "Takes lithium"]], (v, g) => {
        const p = v("pred"), gl = v("glu"), k = v("ket"), L = [];
        if ((n(p) && (p < 0 || p > 200)) || (n(gl) && (gl < 0.5 || gl > 80)) || (n(k) && (k < 0 || k > 15))) return null;
        if (g("unable") && g("sadmans")) L.push("PAUSE sulfonylureas, ACEi/ARB, diuretics, metformin, NSAIDs, SGLT2i; restart 24–48 h after eating/drinking normally (no double doses).");
        if (g("unable") && g("lith")) L.push("Lithium: risk of toxicity with dehydration — seek advice, check level.");
        if (g("insulin")) L.push("NEVER stop insulin; check glucose 2–4-hourly" + (g("t1") ? " and ketones" : "") + "; keep fluids up (sugary drinks if not eating).");
        if (n(gl) && gl > 14 && n(k)) L.push(k >= 3 ? "Ketones " + k + " ≥ 3: go to hospital now (DKA risk)." : k >= 1.5 ? "Ketones " + k + ": extra rapid-acting insulin (10–20% of TDD), recheck in 2 h; seek help." : "Ketones " + k + ": continue monitoring.");
        if (g("ai")) {
          if (g("vomitsteroid")) L.push("Cannot take steroid tablets: hydrocortisone 100 mg IM now and attend hospital (adrenal crisis risk).");
          else if (g("fever")) L.push("Fever/illness: DOUBLE steroid dose" + (n(p) ? " (prednisolone " + p + " → " + (p * 2) + " mg)" : "") + " until recovered; carry Steroid Emergency Card.");
          else L.push("Steroid users: carry emergency card; double dose if febrile illness.");
        }
        if (!L.length) L.push("No high-risk sick day medicines ticked: maintain fluids; seek help if unable to keep fluids down > 24 h.");
        return L;
      });
    },
    dccalc(el, U) {
      build(el, U, "Discharge readiness and risk", [["age", "Age (years)", "e.g. 78"], ["meds", "Number of regular medicines", "e.g. 9"], ["adm", "Admissions in past 12 months", "e.g. 1"]], [["stable", "Clinically stable 24 h, eating, mobile at baseline"], ["recon", "Medicines reconciled and changes explained"], ["summ", "Discharge summary with pending results and actions"], ["support", "Home support/equipment arranged"], ["teach", "Patient/carer understands plan (teach-back)"], ["fu", "Follow-up booked"], ["hf", "Heart failure/COPD/frailty/cognitive impairment"], ["alone", "Lives alone"]], (v, g) => {
        const a = v("age"), m = v("meds"), ad = v("adm"), L = [];
        if (!n(a) || a < 16 || a > 110 || (n(m) && (m < 0 || m > 50)) || (n(ad) && (ad < 0 || ad > 50))) return null;
        const miss = [];
        if (!g("stable")) miss.push("clinical stability");
        if (!g("recon")) miss.push("medicines reconciliation");
        if (!g("summ")) miss.push("discharge summary");
        if (!g("support")) miss.push("home support");
        if (!g("teach")) miss.push("patient understanding");
        if (!g("fu")) miss.push("follow-up");
        L.push(miss.length ? "NOT READY — outstanding: " + miss.join(", ") + "." : "Discharge checklist complete.");
        let risk = 0;
        if (a >= 75) risk++;
        if (n(m) && m >= 5) risk++;
        if (n(ad) && ad >= 1) risk++;
        if (g("hf")) risk++;
        if (g("alone")) risk++;
        L.push(risk >= 3 ? "HIGH readmission risk (" + risk + " factors): phone call 48–72 h, review within 7 days, community nursing, pharmacist medicines review." : risk >= 1 ? "Moderate risk (" + risk + " factor(s)): follow-up within 14 days." : "Low readmission risk.");
        return L;
      });
    },
    shycalc(el, U) {
      build(el, U, "Subclinical hyperthyroidism", [["tsh", "TSH (mU/L)", "e.g. 0.05"], ["age", "Age (years)", "e.g. 70"]], [["norm", "FT4 and FT3 normal"], ["rep", "Low TSH confirmed on repeat (6–12 weeks)"], ["thyrox", "Taking levothyroxine"], ["cancer", "Thyroid cancer (intended suppression)"], ["preg", "First trimester pregnancy"], ["cardiac", "AF or heart disease"], ["bone", "Osteoporosis / postmenopausal"], ["symp", "Hyperthyroid symptoms"]], (v, g) => {
        const t = v("tsh"), a = v("age"), L = [];
        if (!n(t) || t < 0 || t > 100 || !n(a) || a < 12 || a > 110) return null;
        if (t >= 0.4) { L.push("TSH " + t + ": not suppressed."); return L; }
        if (!g("norm")) { L.push("FT4/FT3 raised: overt hyperthyroidism (or low FT4: consider central hypothyroidism/non-thyroidal illness)."); return L; }
        if (g("preg")) { L.push("First trimester: low TSH usually physiological (hCG) — do not treat; recheck later."); return L; }
        const grade = t < 0.1 ? 2 : 1;
        L.push("Grade " + grade + " subclinical hyperthyroidism (TSH " + t + ").");
        if (g("thyrox")) { L.push(g("cancer") ? "Thyroid cancer: suppression may be intended — follow oncology target." : "Exogenous: reduce levothyroxine dose; recheck TSH in 6–8 weeks."); return L; }
        if (!g("rep")) L.push("Repeat TSH/FT4/FT3 in 6–12 weeks (2–6 weeks if cardiac disease) before deciding.");
        else {
          L.push("Find cause: TRAb, thyroid scintigraphy/uptake, ultrasound if nodular.");
          if (grade === 2 && a >= 65) L.push("Grade 2, ≥ 65: TREAT (radioiodine for nodular disease; antithyroid drug for Graves').");
          else if (grade === 2 || (grade === 1 && a >= 65 && (g("cardiac") || g("bone")))) L.push("Consider treatment" + (g("cardiac") ? " (cardiac disease)" : "") + (g("bone") ? " (bone risk)" : "") + (g("symp") ? " (symptoms)" : "") + ".");
          else L.push("Grade 1: monitor TSH every 6–12 months.");
        }
        if (g("cardiac") || g("symp")) L.push("Beta-blocker for symptoms/AF rate control; ECG.");
        return L;
      });
    },
    cvrcalc(el, U) {
      build(el, U, "CVD risk band (approximate)", [["age", "Age (years)", "e.g. 58"], ["sbp", "Systolic BP (mmHg)", "e.g. 150"], ["chol", "Total cholesterol (mmol/L) if known", "e.g. 5.5"], ["bmi", "BMI (kg/m²) if no cholesterol", "e.g. 27"]], [["male", "Male"], ["smoke", "Current smoker"], ["dm", "Diabetes"], ["cvd", "Established CVD (MI, stroke, PAD)"], ["ckd", "CKD"], ["fh", "Familial hypercholesterolaemia / LDL ≥ 4.9"]], (v, g) => {
        const a = v("age"), s = v("sbp"), c = v("chol"), b = v("bmi"), L = [];
        if (!n(a) || a < 18 || a > 100 || !n(s) || s < 70 || s > 260 || (n(c) && (c < 1 || c > 20)) || (n(b) && (b < 10 || b > 80))) return null;
        if (g("cvd")) { L.push("Established CVD: secondary prevention — high-intensity statin, antiplatelet, BP < 130/80; risk chart not applicable."); return L; }
        let pts = 0;
        pts += a >= 70 ? 4 : a >= 60 ? 3 : a >= 50 ? 2 : a >= 40 ? 1 : 0;
        pts += g("male") ? 1 : 0;
        pts += g("smoke") ? 2 : 0;
        pts += g("dm") ? 2 : 0;
        pts += s >= 180 ? 3 : s >= 160 ? 2 : s >= 140 ? 1 : 0;
        if (n(c)) pts += c >= 7 ? 2 : c >= 6 ? 1 : 0; else if (n(b)) pts += b >= 35 ? 2 : b >= 30 ? 1 : 0;
        const band = pts >= 9 ? "≥ 30%" : pts >= 7 ? "20–30%" : pts >= 5 ? "10–20%" : pts >= 3 ? "5–10%" : "< 5%";
        L.push("Approximate 10-year risk band: " + band + " (use the WHO South Asia " + (n(c) ? "laboratory" : "non-laboratory") + " chart for the exact value).");
        const high = pts >= 7 || (g("dm") && a >= 40) || g("ckd") || g("fh");
        if (high) L.push("HIGH risk" + (g("dm") && a >= 40 ? " (diabetes ≥ 40)" : "") + (g("ckd") ? " (CKD)" : "") + (g("fh") ? " (FH)" : "") + ": statin; treat BP if ≥ 130/80; review 3–6-monthly.");
        else if (pts >= 5) L.push("10–20%: lifestyle; BP drugs if persistently ≥ 140/90; consider statin; review 6–12 months.");
        else L.push("< 10%: lifestyle advice; reassess in 1–2 years" + (s >= 160 ? "; treat BP ≥ 160/100 regardless." : "."));
        if (g("smoke")) L.push("Stop smoking: largest single modifiable benefit.");
        L.push("Aspirin not recommended for primary prevention.");
        return L;
      });
    }
  });
})();
