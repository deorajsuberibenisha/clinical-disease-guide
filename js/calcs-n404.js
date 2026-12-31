/* N-404 calculators: hrigcalc, opubcalc, freibcalc, spvtcalc, alagcalc */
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
    hrigcalc(el, U) {
      build(el, U, "Hallux rigidus", [["df", "Big toe dorsiflexion (degrees)", "e.g. 30"], ["age", "Age (years)", "e.g. 50"]], [["mid", "Pain at mid-range motion (not just end range)"], ["xr_mild", "X-ray: dorsal spur, joint space preserved"], ["xr_sev", "X-ray: severe narrowing/cysts"], ["hot", "Acute red hot swollen joint"], ["multi", "Other joints inflamed"]], (v, g) => {
        const d = v("df"), a = v("age"), L = [];
        if (!n(d) || d < 0 || d > 120 || !n(a) || a < 5 || a > 110) return null;
        if (g("hot")) { L.push("Acute red hot joint: exclude gout/septic arthritis first."); return L; }
        if (g("multi")) L.push("Multiple joints: consider inflammatory arthritis.");
        let gr = d >= 40 && !g("xr_sev") ? 1 : d >= 20 && !g("xr_sev") ? 2 : 3;
        if (g("mid") || (d <= 10 && g("xr_sev"))) gr = 4;
        if (!g("xr_mild") && !g("xr_sev") && d > 60) gr = 0;
        L.push("Approximate Coughlin–Shurnas grade " + gr + " (dorsiflexion " + d + "°).");
        L.push("All: stiff/rocker sole, wide toe box, analgesia.");
        if (gr >= 1 && gr <= 2) L.push("Persistent pain: cheilectomy.");
        else if (gr === 3) L.push("Grade 3: cheilectomy possible but higher conversion; arthrodesis often better.");
        else if (gr === 4) L.push("Grade 4 (mid-range pain/severe): first MTP arthrodesis.");
        return L;
      });
    },
    opubcalc(el, U) {
      build(el, U, "Osteitis pubis", [["wks", "Duration of pain (weeks)", "e.g. 8"], ["temp", "Temperature (°C)", "e.g. 36.8"], ["crp", "CRP (mg/L)", "e.g. 4"]], [["sym", "Tender pubic symphysis"], ["sq", "Painful adductor squeeze test"], ["kick", "Kicking/running sport or postpartum"], ["mri", "MRI parasymphyseal oedema"], ["surg", "Recent pelvic/urological surgery or injecting drug use"], ["hip", "Painful hip flexion-internal rotation"]], (v, g) => {
        const w = v("wks"), t = v("temp"), c = v("crp"), L = [];
        if (!n(w) || w < 0 || w > 1000 || !n(t) || t < 30 || t > 43 || !n(c) || c < 0 || c > 500) return null;
        if (t >= 38 || c > 30 || g("surg")) L.push("Fever/high CRP/surgery or IV drug use: exclude septic symphysitis — urgent MRI, cultures, aspiration.");
        const s = ["sym", "sq", "kick", "mri"].filter(k => g(k)).length;
        if (s >= 3) L.push("Osteitis pubis likely (" + s + "/4).");
        else if (s) L.push("Possible (" + s + "/4): MRI pelvis.");
        else L.push("Select findings.");
        if (g("hip")) L.push("Hip signs: assess for femoroacetabular impingement.");
        if (s >= 2 && t < 38 && c <= 30) L.push("Relative rest, analgesia, staged core/adductor rehab; expect ~3 months" + (w > 26 ? "; > 6 months — consider injection/shock wave." : "."));
        return L;
      });
    },
    freibcalc(el, U) {
      build(el, U, "Freiberg disease", [["age", "Age (years)", "e.g. 15"], ["mon", "Months of conservative treatment", "e.g. 2"]], [["pain", "Pain/swelling at 2nd or 3rd MT head"], ["xr", "X-ray flattening/sclerosis"], ["mri", "MRI oedema with normal X-ray"], ["collapse", "Collapse, loose bodies or arthritis"], ["shaft", "Tenderness along shaft (not head)"]], (v, g) => {
        const a = v("age"), m = v("mon"), L = [];
        if (!n(a) || a < 5 || a > 100 || !n(m) || m < 0 || m > 240) return null;
        if (g("shaft")) L.push("Shaft tenderness: consider metatarsal stress fracture.");
        if (!g("pain")) { if (!g("shaft")) L.push("Select findings."); return L; }
        if (g("collapse")) L.push("Late stage (collapse/arthritis): joint-sacrificing surgery if symptomatic (avoid simple head excision).");
        else if (g("xr") || g("mri")) L.push("Early-stage Freiberg: offload (stiff sole, metatarsal pad, boot/cast), analgesia.");
        else L.push("X-ray; MRI if normal and pain persists.");
        if ((g("xr") || g("mri")) && !g("collapse")) L.push(m >= 6 ? "≥ 6 months conservative without relief: CT staging, joint-preserving surgery." : "Continue conservative care to at least 6 months (" + m + " so far).");
        if (a <= 17 && a >= 11) L.push("Typical age group (11–17).");
        return L;
      });
    },
    spvtcalc(el, U) {
      build(el, U, "Splenic vein thrombosis", [["plt", "Platelets (×10⁹/L)", "e.g. 110"]], [["svt", "Imaging: splenic vein thrombosis, portal vein patent"], ["gv", "Gastric varices (isolated)"], ["bleed", "Upper GI bleeding"], ["liver", "Abnormal liver tests / cirrhosis"], ["panc", "Pancreatitis history"], ["mass", "Pancreatic mass"], ["acute", "Thrombosis recent (< 4 weeks)"]], (v, g) => {
        const p = v("plt"), L = [];
        if (!n(p) || p < 1 || p > 2000) return null;
        if (g("liver")) L.push("Abnormal liver/cirrhosis: generalised portal hypertension more likely — check portal vein.");
        if (g("svt") && !g("liver")) L.push("Sinistral portal hypertension" + (g("panc") ? " (pancreatitis-related)." : ": find cause — pancreas imaging, JAK2/thrombophilia."));
        else if (!g("svt") && g("gv")) L.push("Isolated gastric varices: contrast CT/Doppler of splenic vein.");
        else if (!g("liver")) L.push("Select findings.");
        if (g("mass")) L.push("Pancreatic mass: cancer work-up.");
        if (g("bleed")) L.push("Bleeding: resuscitate, terlipressin/octreotide, antibiotics, endoscopic glue; then splenectomy or splenic artery embolisation.");
        else if (g("svt")) L.push("No bleeding: observe" + (g("acute") ? "; consider anticoagulation for recent thrombosis if bleeding risk acceptable." : "."));
        if (p < 100) L.push("Platelets " + p + ": hypersplenism.");
        return L;
      });
    },
    alagcalc(el, U) {
      build(el, U, "Alagille syndrome", [["ggt", "GGT (U/L)", "e.g. 400"], ["db", "Conjugated bilirubin (µmol/L)", "e.g. 90"]], [["chol", "Cholestasis / bile duct paucity"], ["heart", "Peripheral pulmonary stenosis / other heart defect"], ["vert", "Butterfly vertebrae"], ["eye", "Posterior embryotoxon"], ["face", "Characteristic facies"], ["kid", "Kidney anomaly"], ["gene", "JAG1/NOTCH2 variant"], ["acholic", "Persistently acholic stools"]], (v, g) => {
        const gt = v("ggt"), d = v("db"), L = [];
        if (!n(gt) || gt < 1 || gt > 5000 || !n(d) || d < 0 || d > 800) return null;
        if (d > 17) L.push("Conjugated bilirubin " + d + ": cholestasis" + (gt > 200 ? " with high GGT." : gt < 100 ? " with low/normal GGT — consider PFIC." : "."));
        const f = ["chol", "heart", "vert", "eye", "face", "kid"].filter(k => g(k)).length;
        if (g("gene")) L.push("Pathogenic variant: Alagille confirmed.");
        else L.push(f >= 3 ? "Alagille likely (" + f + "/6 features) — JAG1/NOTCH2 testing." : f ? f + "/6 features: echo, spine X-ray, slit-lamp, renal US." : "Select features.");
        if (g("acholic") && f < 3 && !g("gene")) L.push("Acholic stools without syndromic features: urgent biliary atresia work-up.");
        if (g("gene") || f >= 3) L.push("Avoid Kasai; fat-soluble vitamins, MCT nutrition; itch: UDCA, rifampicin, IBAT inhibitor.");
        return L;
      });
    }
  });
})();
