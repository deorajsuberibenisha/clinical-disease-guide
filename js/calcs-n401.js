/* N-401 calculators: taocalc, fmdcalc, lipcalc, chorcalc, oocalc */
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
    taocalc(el, U) {
      build(el, U, "Buerger disease", [["age", "Age at symptom onset (years)", "e.g. 32"]], [["tob", "Current/recent tobacco (smoked or chewed)"], ["distal", "Distal limb ischaemia (digits, foot arch claudication)"], ["upper", "Upper limb involvement / abnormal Allen test"], ["phleb", "Migratory superficial thrombophlebitis"], ["dm", "Diabetes"], ["emb", "Cardiac embolic source"], ["ctd", "Features of connective tissue disease / antiphospholipid"], ["gang", "Gangrene or non-healing ulcer"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 5 || a > 100) return null;
        const pos = (a < 50 ? 1 : 0) + ["tob", "distal", "upper", "phleb"].filter(k => g(k)).length;
        const excl = ["dm", "emb", "ctd"].filter(k => g(k));
        L.push("Supporting features: " + pos + "/5 (age < 50, tobacco, distal ischaemia, upper limb, phlebitis).");
        if (excl.length) L.push("Alternative cause present (" + excl.map(k => ({dm: "diabetes", emb: "embolic source", ctd: "CTD/antiphospholipid"})[k]).join(", ") + "): Buerger diagnosis doubtful — investigate that cause.");
        else if (pos >= 4 && g("tob")) L.push("Buerger disease likely: confirm with Doppler/angiography; complete, permanent tobacco cessation is essential.");
        else if (pos >= 2) L.push("Possible: exclude diabetes, emboli, CTD, thrombophilia; angiography.");
        else L.push("Unlikely pattern.");
        if (g("gang")) L.push("Tissue loss: wound care, analgesia, consider IV iloprost; amputation if non-healing with ongoing tobacco.");
        if (g("tob")) L.push("Even 1–2 cigarettes/day or chewing keeps disease active — cessation support (bupropion/varenicline).");
        return L;
      });
    },
    fmdcalc(el, U) {
      build(el, U, "Fibromuscular dysplasia", [["age", "Age (years)", "e.g. 35"], ["sbp", "Systolic BP (mmHg)", "e.g. 165"]], [["female", "Female"], ["beads", "Imaging: string of beads / focal stenosis"], ["only", "Only aneurysm/dissection/tortuosity on imaging"], ["tinn", "Pulsatile tinnitus / headache"], ["diss", "Cervical or coronary dissection"], ["resist", "Resistant hypertension or rising creatinine on ACEi"], ["head2pel", "Head-to-pelvis imaging done"]], (v, g) => {
        const a = v("age"), s = v("sbp"), L = [];
        if (!n(a) || a < 1 || a > 100 || !n(s) || s < 60 || s > 300) return null;
        if (g("beads")) L.push("FMD confirmed (beaded/focal lesion). Low-dose aspirin 75–100 mg daily; BP control.");
        else if (g("only")) L.push("Aneurysm/dissection/tortuosity alone does not diagnose FMD — look for beaded/focal lesion elsewhere.");
        else {
          const sus = (a < 40 && s >= 140 ? 1 : 0) + (g("female") ? 1 : 0) + (g("tinn") ? 1 : 0) + (g("diss") ? 1 : 0) + (g("resist") ? 1 : 0);
          L.push(sus >= 2 ? "FMD should be considered (" + sus + " clues): renal duplex/CTA." : "Low suspicion.");
        }
        if ((g("beads") || g("diss")) && !g("head2pel")) L.push("Arrange one-time brain-to-pelvis CTA/MRA (aneurysms, dissections).");
        if (g("beads") && (s >= 140 || g("resist"))) L.push("Renovascular hypertension: catheter angiography with pressure gradient; balloon angioplasty (no stent) if significant.");
        return L;
      });
    },
    lipcalc(el, U) {
      build(el, U, "Lipoedema vs lymphoedema vs obesity", [["bmi", "BMI (kg/m²)", "e.g. 31"]], [["female", "Female"], ["sym", "Bilateral symmetric legs (± arms)"], ["feet", "Feet involved/swollen"], ["pain", "Pain, tenderness, easy bruising"], ["stem", "Stemmer sign positive"], ["diet", "Legs unchanged despite weight loss"], ["pit", "Pitting oedema"]], (v, g) => {
        const b = v("bmi"), L = [];
        if (!n(b) || b < 12 || b > 80) return null;
        const lip = (g("female") ? 1 : 0) + (g("sym") ? 1 : 0) + (!g("feet") ? 1 : 0) + (g("pain") ? 1 : 0) + (g("diet") ? 1 : 0);
        if (g("stem") || g("feet")) L.push("Feet involved / Stemmer positive: lymphoedema (primary, secondary or lipolymphoedema).");
        if (lip >= 4 && !g("stem")) L.push("Lipoedema likely (" + lip + "/5 features): compression for pain, exercise, healthy weight; liposuction for selected.");
        else if (!g("stem") && !g("feet")) L.push(lip >= 2 ? "Possible lipoedema — review distribution and pain." : "Pattern not typical of lipoedema.");
        if (b >= 30) L.push("BMI " + b + ": obesity co-exists — weight management helps overall but not lipoedema fat itself.");
        if (g("pit")) L.push("Pitting oedema: check venous, cardiac, renal, thyroid causes.");
        return L;
      });
    },
    chorcalc(el, U) {
      build(el, U, "Chordoma red flags", [["age", "Age (years)", "e.g. 58"], ["mon", "Duration of pain (months)", "e.g. 6"]], [["sacral", "Sacral/coccyx pain"], ["mass", "Mass on rectal exam / imaging"], ["bb", "Bowel or bladder dysfunction"], ["diplo", "Diplopia / VI nerve palsy / lower cranial nerve signs"], ["night", "Night or rest pain"], ["bx", "Biopsy planned outside sarcoma centre"]], (v, g) => {
        const a = v("age"), m = v("mon"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(m) || m < 0 || m > 600) return null;
        const flags = ["mass", "bb", "night"].filter(k => g(k)).length + (m >= 3 ? 1 : 0) + (a >= 40 ? 1 : 0);
        if (g("sacral")) {
          L.push("Sacral pain red flags: " + flags + "/5.");
          L.push(g("mass") || g("bb") ? "URGENT MRI pelvis/sacrum (± cauda equina pathway if acute bladder/bowel change)." : flags >= 3 ? "MRI sacrum; rectal examination." : "Likely benign (e.g. coccydynia) — review if persists.");
        }
        if (g("diplo")) L.push("Cranial nerve signs: MRI/CT skull base — clival chordoma among differentials.");
        if (!g("sacral") && !g("diplo")) L.push("Select site findings.");
        if (g("bx")) L.push("Do not biopsy locally — refer for planned biopsy in the resection tract (seeding risk).");
        return L;
      });
    },
    oocalc(el, U) {
      build(el, U, "Osteoid osteoma", [["age", "Age (years)", "e.g. 15"], ["crp", "CRP (mg/L)", "e.g. 3"]], [["night", "Night pain"], ["nsaid", "Marked relief with NSAIDs"], ["nidus", "CT lucent nidus < 2 cm"], ["fever", "Fever / systemic illness"], ["spine", "Spinal lesion / painful scoliosis"], ["aggr", "Aggressive bone destruction / soft-tissue mass"]], (v, g) => {
        const a = v("age"), c = v("crp"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(c) || c < 0 || c > 500) return null;
        if (g("aggr")) { L.push("Aggressive features: urgent bone tumour pathway (MRI, biopsy at sarcoma centre)."); return L; }
        if (g("fever") || c > 20) L.push("Fever/CRP " + c + ": exclude osteomyelitis/Brodie abscess.");
        const s = (g("night") ? 1 : 0) + (g("nsaid") ? 1 : 0) + (a >= 5 && a <= 30 ? 1 : 0);
        if (g("nidus")) L.push("Nidus on CT" + (s >= 2 ? " with typical history" : "") + ": osteoid osteoma — CT-guided RFA (> 90% success); NSAIDs meanwhile.");
        else L.push(s >= 2 ? "Typical history (" + s + "/3): thin-slice CT to find nidus." : "Atypical — broader work-up.");
        if (g("spine")) L.push("Spinal lesion: surgery may be preferred near nerve roots.");
        if (a < 16) L.push("Child: use ibuprofen, not aspirin.");
        return L;
      });
    }
  });
})();
