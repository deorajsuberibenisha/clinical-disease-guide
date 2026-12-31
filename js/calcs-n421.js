/* N-421 calculators: suprascalc, qsscalc, tarlcalc, pinecalc, chycalc */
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
    suprascalc(el, U) {
      build(el, U, "Suprascapular neuropathy", [["mo", "Months of symptoms", "e.g. 2"]], [["ss", "Supraspinatus also weak/wasted"], ["cyst", "Cyst on MRI/ultrasound"], ["atro", "Visible infraspinatus atrophy"], ["neck", "Neck pain/dermatomal symptoms"], ["acute", "Sudden severe pain before weakness"]], (v, g) => {
        const m = v("mo"), L = [];
        if (!n(m) || m < 0 || m > 240) return null;
        if (g("acute")) L.push("Acute severe pain then weakness: consider Parsonage–Turner (brachial neuritis).");
        if (g("neck")) L.push("Neck/dermatomal symptoms: exclude C5–6 radiculopathy (cervical MRI).");
        L.push(g("ss") ? "Both muscles: compression at suprascapular notch (or proximal)." : "Isolated infraspinatus: spinoglenoid notch lesion likely.");
        if (g("cyst")) L.push("Cyst: ultrasound-guided aspiration or arthroscopic excision ± labral repair; don't delay > 3 months.");
        else if (m >= 3 || g("atro")) L.push("≥ 3 months or atrophy: EMG and surgical opinion (decompression).");
        else L.push("Rehabilitation (scapular/cuff), activity modification, NSAID; review at 3 months.");
        return L;
      });
    },
    qsscalc(el, U) {
      build(el, U, "Quadrilateral space syndrome", [["mo", "Months of symptoms", "e.g. 3"]], [["isch", "Cold/painful/discoloured fingers"], ["tm", "Teres minor/deltoid atrophy on MRI"], ["emg", "Axillary denervation on EMG"], ["rehab", "Completed 3–6 months rehab"], ["infra", "Infraspinatus wasting instead"]], (v, g) => {
        const m = v("mo"), L = [];
        if (!n(m) || m < 0 || m > 240) return null;
        if (g("isch")) L.push("Digital ischaemia: URGENT vascular — Doppler/angiography, thrombolysis/anticoagulation.");
        if (g("infra")) L.push("Infraspinatus wasting points to suprascapular neuropathy.");
        if (g("tm") || g("emg")) L.push("Axillary nerve involvement supported.");
        if (g("rehab") || m >= 6) L.push("Refractory: surgical decompression of the quadrilateral space.");
        else L.push("Rehabilitation, posterior capsule stretching, avoid aggravating overhead activity.");
        return L;
      });
    },
    tarlcalc(el, U) {
      build(el, U, "Tarlov cyst", [["mm", "Largest cyst diameter (mm)", "e.g. 18"], ["pain", "Pain score (0–10)", "e.g. 6"]], [["pos", "Worse sitting/standing, better lying"], ["rad", "Radicular pain matching cyst level"], ["sph", "New bladder/bowel/saddle symptoms"], ["disc", "Other explanatory lesion (disc etc.)"]], (v, g) => {
        const s = v("mm"), p = v("pain"), L = [];
        if (!n(s) || s <= 0 || s > 150 || !n(p) || p < 0 || p > 10) return null;
        if (g("sph")) L.push("New sphincter/saddle symptoms: urgent MRI — exclude cauda equina.");
        if (p === 0 && !g("rad")) { L.push("Asymptomatic incidental cyst: reassure, no follow-up imaging."); return L; }
        if (g("disc")) L.push("Treat other lesion first; cyst may be incidental.");
        if (s > 15 && g("rad") && (g("pos") || g("sph"))) L.push("Large (" + s + " mm) cyst with matching symptoms: refer spinal team (aspiration/fibrin sealant or microsurgery).");
        else L.push("Conservative: analgesia, gabapentin/amitriptyline, physiotherapy, cushion.");
        return L;
      });
    },
    pinecalc(el, U) {
      build(el, U, "Pineal cyst", [["mm", "Cyst diameter (mm)", "e.g. 8"]], [["atyp", "Nodular/thick enhancement or solid part"], ["upgaze", "Upgaze palsy/Parinaud"], ["hydro", "Hydrocephalus"], ["sudden", "Sudden severe headache/collapse"], ["grow", "Growth on follow-up"]], (v, g) => {
        const s = v("mm"), L = [];
        if (!n(s) || s <= 0 || s > 80) return null;
        if (g("sudden")) L.push("Sudden severe headache: URGENT CT — pineal apoplexy.");
        if (g("upgaze") || g("hydro")) L.push("Symptomatic compression: urgent neurosurgery.");
        if (g("atyp") || g("grow")) L.push("Atypical/growing: contrast MRI, tumour markers (AFP, beta-hCG), neurosurgery.");
        if (!g("atyp") && !g("grow") && !g("upgaze") && !g("hydro") && !g("sudden")) L.push(s >= 10 ? "Typical cyst ≥ 10 mm: single MRI in ~12 months, discharge if stable." : "Typical cyst < 10 mm: reassure, no follow-up imaging.");
        return L;
      });
    },
    chycalc(el, U) {
      build(el, U, "Chyluria", [["alb", "Serum albumin (g/L)", "e.g. 34"], ["wt", "Weight loss (%)", "e.g. 2"]], [["tg", "Urine triglycerides positive"], ["clot", "Chylous clots/retention"], ["blood", "Haematochyluria"], ["fil", "Filarial antigen/smear positive"], ["afb", "Urine AFB positive"], ["fail", "Failed 3 months diet"]], (v, g) => {
        const a = v("alb"), w = v("wt"), L = [];
        if (!n(a) || a < 5 || a > 60 || !n(w) || w < 0 || w > 60) return null;
        if (!g("tg")) L.push("Confirm with urinary triglycerides/ether test; consider phosphaturia, pyuria, lipiduria.");
        const sev = a < 30 || w >= 10 ? "severe" : g("clot") || g("blood") ? "moderate" : "mild";
        L.push("Grade: " + sev + ".");
        if (g("afb")) L.push("Urine AFB: treat genitourinary TB.");
        if (g("fil")) L.push("Filarial infection: antifilarial treatment per national programme.");
        L.push("High-protein, low-fat diet with MCT; high fluids.");
        if (g("clot")) L.push("Clots: catheter/washout if retention.");
        if (sev === "severe" || g("fail")) L.push("Refer urology: renal pelvic sclerotherapy or lymphatic disconnection.");
        return L;
      });
    }
  });
})();
