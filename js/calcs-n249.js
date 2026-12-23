/* N-249 calculators: groinherniacalc, ventralcalc, ppucalc, breastabscesscalc, acpocalc. Sources on each page (HerniaSurge 2018/2023, EHS/AHS, WSES 2020, ABM/WHO, ASGE/ASCRS). */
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
    groinherniacalc(el, U) {
      build(el, U, "Groin hernia", [["age", "Age (years)", "e.g. 58"]], [["female", "Female"], ["fem", "Lump below/lateral to pubic tubercle (femoral)"], ["irr", "Irreducible"], ["pain", "Painful/tender lump"], ["vomit", "Vomiting, distension, no flatus"], ["sys", "Fever, tachycardia, red skin, raised lactate"], ["sympt", "Symptoms limiting activity"], ["bilat", "Bilateral"], ["recur", "Recurrent after open repair"], ["frail", "Frail / high anaesthetic risk"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 16 || a > 110) return null;
        if (g("sys") || (g("irr") && (g("pain") || g("vomit")))) { L.push((g("sys") ? "STRANGULATION suspected" : "INCARCERATED/obstructed hernia") + ": emergency surgery — fluids, analgesia, NG if vomiting; do not force reduction."); return L; }
        if (g("irr")) L.push("Irreducible but painless: urgent surgical review (incarceration risk).");
        if (g("fem")) L.push("Femoral hernia: timely repair (high strangulation risk) — laparo-endoscopic if expertise available.");
        else if (g("female")) L.push("Woman with groin hernia: repair (consider occult femoral) — laparo-endoscopic preferred.");
        else if (!g("sympt") && !g("pain")) L.push("Asymptomatic/minimally symptomatic man: watchful waiting is safe (HerniaSurge); explain emergency warning signs.");
        else L.push("Symptomatic inguinal hernia: elective mesh repair.");
        if (g("bilat") || g("recur")) L.push((g("bilat") ? "Bilateral" : "Recurrent after open repair") + ": TEP/TAPP laparo-endoscopic repair preferred.");
        else if (!g("fem") && !g("female")) L.push("Technique: open Lichtenstein or TEP/TAPP per expertise" + (g("frail") ? "; frail — Lichtenstein under local anaesthesia." : "."));
        return L;
      });
    },
    ventralcalc(el, U) {
      build(el, U, "Ventral hernia", [["def", "Defect width (cm)", "e.g. 2"], ["bmi", "BMI (kg/m²)", "e.g. 31"], ["hba1c", "HbA1c (%, optional)", "e.g. 7.2"]], [["inc", "Incisional (previous surgery)"], ["sympt", "Symptomatic"], ["comp", "Painful, irreducible, skin change or obstruction"], ["smoke", "Current smoker"], ["cirr", "Cirrhosis with ascites"], ["thin", "Thinned/ulcerated skin over hernia"], ["div", "Midline bulge with no fascial defect (divarication)"], ["preg", "Plans further pregnancy"]], (v, g) => {
        const d = v("def"), b = v("bmi"), h = v("hba1c"), L = [];
        if (!n(d) || d < 0 || d > 40 || !n(b) || b < 12 || b > 80 || (n(h) && (h < 4 || h > 20))) return null;
        if (g("div")) { L.push("Divarication of recti — not a hernia; no strangulation risk; core physiotherapy."); return L; }
        if (g("comp")) { L.push("Incarcerated/strangulated: emergency repair."); return L; }
        if (g("cirr")) L.push("Cirrhosis with ascites: control ascites" + (g("thin") ? "; thinned/ulcerated skin — urgent repair (rupture risk)." : "; plan elective repair with hepatology."));
        if (!g("sympt") && !g("inc") && d < 2) L.push("Small asymptomatic primary hernia: watchful waiting acceptable.");
        else L.push((g("inc") ? "Incisional hernia: mesh repair (sublay/retromuscular or laparoscopic IPOM)" : d >= 1 ? "Mesh repair recommended (defect ≥ 1 cm)" : "Suture repair acceptable for very small defect") + (d > 10 ? "; large defect — CT and specialist abdominal wall unit." : "."));
        const opt = [];
        if (g("smoke")) opt.push("stop smoking ≥ 4 weeks"); if (b >= 35) opt.push("weight loss (BMI " + b.toFixed(0) + ")"); if (n(h) && h >= 8) opt.push("glycaemic control (HbA1c " + h + "%)");
        if (opt.length && (g("inc") || g("sympt"))) L.push("Optimise before elective repair: " + opt.join(", ") + ".");
        if (g("preg")) L.push("Further pregnancy planned: defer elective repair if possible.");
        return L;
      });
    },
    ppucalc(el, U) {
      build(el, U, "Perforated peptic ulcer (Boey)", [["sbp", "Systolic BP (mmHg)", "e.g. 95"], ["hrs", "Hours since symptom onset", "e.g. 30"], ["size", "Perforation size (cm, if known)", "e.g. 1"]], [["comorb", "Major comorbidity (cardiac, pulmonary, renal, hepatic, malignancy)"], ["sealed", "Stable with sealed perforation on contrast study"], ["gastric", "Gastric (not duodenal) ulcer"], ["malig", "Suspicious of malignancy"]], (v, g) => {
        const s = v("sbp"), h = v("hrs"), z = v("size"), L = [];
        if (!n(s) || s < 30 || s > 260 || !n(h) || h < 0 || h > 720 || (n(z) && (z < 0 || z > 15))) return null;
        const boey = (s < 100 ? 1 : 0) + (g("comorb") ? 1 : 0) + (h > 24 ? 1 : 0);
        L.push("Boey score " + boey + "/3 — approximate mortality " + ["~1%", "~10%", "~45%", "~100% (historic series)"][boey] + ".");
        L.push("Resuscitate: IV fluids, analgesia, NG tube, IV PPI, broad-spectrum antibiotics (± antifungal if high risk); urgent surgery.");
        if (g("sealed") && boey === 0) L.push("Selected stable patient with sealed perforation: non-operative (Taylor) management possible under close surgical observation.");
        else if ((n(z) && z >= 3) || g("malig")) L.push("Large (≥ 3 cm) or suspicious ulcer: resection rather than patch.");
        else L.push("Omental (Graham) patch repair and lavage — laparoscopic if expertise available.");
        L.push("After: H. pylori test and eradication, stop NSAIDs, PPI 8 weeks" + (g("gastric") ? "; repeat endoscopy with biopsy at 6–8 weeks." : "."));
        return L;
      });
    },
    breastabscesscalc(el, U) {
      build(el, U, "Breast abscess", [["age", "Age (years)", "e.g. 28"], ["size", "Collection size on ultrasound (cm)", "e.g. 3"]], [["lact", "Lactating"], ["peri", "Periareolar, smoker"], ["multi", "Multiloculated"], ["skin", "Thinned or necrotic skin"], ["recur", "Recurrent / fistula"], ["mrsa", "MRSA risk or culture"], ["pen", "Penicillin allergy"], ["persist", "Mass persists after treatment / no fever"]], (v, g) => {
        const a = v("age"), s = v("size"), L = [];
        if (!n(a) || a < 12 || a > 100 || !n(s) || s < 0 || s > 20) return null;
        if (s === 0) { L.push("No collection: treat as mastitis (antibiotics, continue feeding/expressing); re-image if no improvement in 48 h."); return L; }
        L.push(s > 5 || g("multi") || g("skin") ? "Large/multiloculated/skin compromise: incision and drainage (send pus for culture)." : "Ultrasound-guided needle aspiration (repeat every 2–3 days) or mini-incision drainage.");
        L.push("Antibiotics: " + (g("mrsa") ? "MRSA cover per culture (e.g. clindamycin, doxycycline or co-trimoxazole)" : g("pen") ? "clindamycin" : g("lact") ? "flucloxacillin/cloxacillin (or cefalexin)" : "co-amoxiclav (anaerobic cover)") + ".");
        if (g("lact")) L.push("Continue breastfeeding/expressing from both breasts; analgesia (paracetamol, ibuprofen).");
        if (g("peri") || g("recur")) L.push("Periductal mastitis: stop smoking; recurrent abscess or fistula → total duct excision.");
        if (g("persist") || (!g("lact") && a >= 35)) L.push("Persistent mass or non-lactational inflammation ≥ 35–40: triple assessment to exclude inflammatory breast cancer; consider TB/granulomatous mastitis.");
        return L;
      });
    },
    acpocalc(el, U) {
      build(el, U, "Colonic pseudo-obstruction", [["caec", "Caecal diameter (cm)", "e.g. 11"], ["days", "Days of distension", "e.g. 3"], ["hr", "Heart rate (/min)", "e.g. 88"], ["k", "Potassium (mmol/L, optional)", "e.g. 3.2"]], [["mech", "Mechanical obstruction excluded on CT"], ["perit", "Peritonitis, tenderness or rising lactate"], ["fail", "Failed 24–48 h conservative care"], ["neo", "Neostigmine already given without response"], ["brady", "Bradycardia, recent MI or active bronchospasm"], ["opioid", "On opioids/anticholinergics"]], (v, g) => {
        const c = v("caec"), d = v("days"), hr = v("hr"), k = v("k"), L = [];
        if (!n(c) || c < 2 || c > 30 || !n(d) || d < 0 || d > 60 || !n(hr) || hr < 20 || hr > 250 || (n(k) && (k < 1 || k > 9))) return null;
        if (g("perit")) { L.push("Peritonitis/ischaemia/perforation signs: emergency surgery."); return L; }
        if (!g("mech")) { L.push("First exclude mechanical obstruction and volvulus: CT abdomen with contrast."); return L; }
        if (c > 12 || d > 6) L.push("High perforation risk (caecum " + c + " cm, " + d + " days).");
        L.push("Supportive: nil by mouth, IV fluids, rectal tube, mobilise/prone position, serial exam and X-ray every 12–24 h" + (g("opioid") ? "; stop opioids/anticholinergics" : "") + (n(k) && k < 4 ? "; correct potassium (" + k + ") and magnesium" : "; check K, Mg, Ca, TFT") + ".");
        if (g("neo")) L.push("Neostigmine failed: colonoscopic decompression ± decompression tube; surgery if that fails.");
        else if (c >= 12 || g("fail")) L.push(g("brady") || hr < 60 ? "Neostigmine relatively contraindicated (bradycardia/MI/bronchospasm): colonoscopic decompression." : "Neostigmine 2 mg IV over 3–5 min with cardiac monitoring and atropine ready (reduce dose in renal impairment).");
        else L.push("Caecum < 12 cm: continue conservative care 24–48 h.");
        return L;
      });
    }
  });
})();
