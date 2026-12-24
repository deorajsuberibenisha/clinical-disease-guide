/* N-313 calculators: fshdcalc, lgmdcalc, mitocalc, cmsyncalc, snapcalc. Sources on each page (GeneReviews FSHD, AAN LGMD, MMS 2017, CMS reviews, StatPearls snapping hip). */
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
    fshdcalc(el, U) {
      build(el, U, "FSHD tool", [["age", "Age at onset (years)", "e.g. 18"], ["ck", "CK (× upper limit of normal)", "e.g. 2"]], [["face", "Facial weakness (whistle/eye closure)"], ["wing", "Scapular winging"], ["asym", "Asymmetric weakness"], ["foot", "Foot drop"], ["fam", "Affected parent"], ["gene", "D4Z4 contraction/SMCHD1 confirmed"]], (v, g) => {
        const a = v("age"), c = v("ck"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(c) || c < 0 || c > 100) return null;
        const s = ["face", "wing", "asym", "foot", "fam"].filter(g).length + (c <= 5 ? 1 : 0);
        if (g("gene")) L.push("FSHD genetically confirmed.");
        else L.push(s >= 4 ? "High clinical suspicion (" + s + "/6): D4Z4 testing (FSHD1), then SMCHD1/methylation (FSHD2)." : s >= 2 ? "Possible FSHD (" + s + "/6): genetic testing; consider LGMD, myositis, Pompe." : "FSHD unlikely (" + s + "/6).");
        if (c > 5) L.push("CK " + c + "× ULN unusually high for FSHD — consider myositis/LGMD.");
        if (g("gene") || s >= 4) {
          if (a < 10) L.push("Early onset: audiometry and dilated retinal exam (Coats-like vasculopathy); developmental review.");
          L.push("PT-guided aerobic exercise; " + (g("foot") ? "ankle-foot orthoses; " : "") + "eye lubrication if incomplete closure; FVC if severe; genetic counselling.");
        }
        return L;
      });
    },
    lgmdcalc(el, U) {
      build(el, U, "LGMD tool", [["fvc", "FVC (% predicted)", "e.g. 75"], ["ef", "LVEF (%; 0 if not done)", "e.g. 55"]], [["lmna", "Lamin A/C (LGMDD/1B)"], ["sg", "Sarcoglycanopathy"], ["fkrp", "FKRP (LGMDR9/2I)"], ["dysf", "Dysferlinopathy"], ["capn", "Calpainopathy"], ["palp", "Palpitations/syncope"], ["steroid", "On steroids for presumed myositis"]], (v, g) => {
        const f = v("fvc"), e = v("ef"), L = [];
        if (!n(f) || f < 5 || f > 150 || !n(e) || e < 0 || e > 90) return null;
        const cardHigh = g("lmna") || g("sg") || g("fkrp");
        L.push(cardHigh ? "High cardiac risk subtype: ECG, echo, Holter at least yearly (even if asymptomatic)." : "Lower cardiac risk subtype: baseline ECG/echo, repeat if symptoms.");
        if (g("lmna") && g("palp")) L.push("LMNA + palpitations/syncope: urgent cardiology — ICD consideration.");
        if (e > 0 && e < 50) L.push("LVEF " + e + "%: heart failure therapy.");
        if (g("fkrp") || g("sg")) L.push("Respiratory-risk subtype: FVC sitting/supine 6–12 monthly.");
        if (f < 50) L.push("FVC " + f + "%: sleep study, consider NIV.");
        else if (f < 80) L.push("FVC " + f + "%: monitor closely.");
        if (g("dysf") && g("steroid")) L.push("Dysferlinopathy on steroids: little benefit — taper with specialist.");
        L.push("Physiotherapy, avoid eccentric overexertion, anaesthetic alert.");
        return L;
      });
    },
    mitocalc(el, U) {
      build(el, U, "Mitochondrial suspicion tool", [["lact", "Plasma lactate (mmol/L)", "e.g. 3.1"]], [["dmdeaf", "Diabetes + sensorineural deafness"], ["ptosis", "Ptosis/external ophthalmoplegia"], ["slike", "Stroke-like episode (non-vascular territory)"], ["myop", "Myopathy/exercise intolerance"], ["card", "Cardiomyopathy/heart block"], ["seiz", "Seizures/encephalopathy"], ["mat", "Maternal relatives affected"], ["polg", "POLG/possible POLG disease"]], (v, g) => {
        const l = v("lact"), L = [];
        if (!n(l) || l < 0 || l > 30) return null;
        const s = ["dmdeaf", "ptosis", "slike", "myop", "card", "seiz", "mat"].filter(g).length + (l > 2.5 ? 1 : 0);
        L.push("Score " + s + "/8: " + (s >= 4 ? "high suspicion — genetic testing (mtDNA blood/urine, nuclear panel; muscle if needed)." : s >= 2 ? "possible — specialist metabolic/neuro review." : "low suspicion."));
        if (g("dmdeaf")) L.push("Test m.3243A>G (urine sediment more sensitive).");
        if (g("slike")) L.push("Stroke-like episode: IV arginine urgently, treat seizures, MRI/MRS.");
        if (g("card") || g("ptosis")) L.push("ECG for conduction block (Kearns-Sayre) — pacemaker if needed.");
        if (g("seiz") || g("polg")) L.push("Avoid valproate" + (g("polg") ? " (POLG — liver failure risk)." : "; prefer levetiracetam."));
        L.push("Emergency care plan: avoid prolonged fasting; anaesthetic alert.");
        return L;
      });
    },
    cmsyncalc(el, U) {
      build(el, U, "CMS tool", [["age", "Age at onset (years)", "e.g. 1"]], [["serneg", "AChR + MuSK antibodies negative"], ["decr", "Decrement on RNS"], ["dok7", "DOK7"], ["slow", "Slow-channel (AChR gain of function)"], ["ache", "Acetylcholinesterase (COLQ) deficiency"], ["chat", "CHAT/RAPSN (episodic apnoea)"], ["achr", "AChR deficiency (CHRNE)"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 90) return null;
        if (!g("serneg")) { L.push("Check AChR/MuSK antibodies — if positive, autoimmune MG."); return L; }
        if (!(g("dok7") || g("slow") || g("ache") || g("chat") || g("achr"))) { L.push(g("decr") ? "Seronegative with decrement: CMS gene panel before choosing drugs." : "Need RNS/SFEMG and genetics."); return L; }
        if (g("dok7")) L.push("DOK7: salbutamol/ephedrine; AVOID pyridostigmine.");
        if (g("slow")) L.push("Slow-channel: fluoxetine or quinidine; AVOID pyridostigmine.");
        if (g("ache")) L.push("COLQ/AChE deficiency: β2-agonist (salbutamol/ephedrine); AVOID pyridostigmine.");
        if (g("chat")) L.push("CHAT/RAPSN: pyridostigmine; apnoea plan with home monitoring, early care with infections.");
        if (g("achr")) L.push("AChR deficiency: pyridostigmine ± 3,4-DAP; salbutamol add-on.");
        L.push("No role for immunotherapy.");
        return L;
      });
    },
    snapcalc(el, U) {
      build(el, U, "Snapping hip tool", [["months", "Symptom duration (months)", "e.g. 4"], ["pain", "Pain score (0–10)", "e.g. 5"]], [["lat", "Lateral, visible snap over trochanter"], ["ant", "Anterior/groin snap on flexion→extension"], ["lock", "Locking/catching, deep groin pain"], ["rehab", "Completed structured rehab"], ["inj", "Injection given"]], (v, g) => {
        const m = v("months"), p = v("pain"), L = [];
        if (!n(m) || m < 0 || m > 600 || !n(p) || p < 0 || p > 10) return null;
        if (g("lat")) L.push("External (ITB over greater trochanter).");
        if (g("ant")) L.push("Internal (iliopsoas) — look for intra-articular lesion (~50%).");
        if (g("lock")) L.push("Intra-articular features: X-ray + MR arthrography (labrum, loose body, FAI).");
        if (!g("lat") && !g("ant") && !g("lock")) L.push("Localise with dynamic ultrasound.");
        if (p === 0) { L.push("Painless: reassure, no treatment."); return L; }
        if (m >= 6 && g("rehab")) L.push("Refractory ≥ 6 months despite rehab" + (g("inj") ? " and injection" : "") + ": surgical opinion (release/lengthening or arthroscopy); warn of weakness.");
        else L.push("Stretching, activity modification, NSAIDs" + (g("inj") ? "" : "; consider guided injection") + "; reassess at 6 months.");
        return L;
      });
    }
  });
})();
