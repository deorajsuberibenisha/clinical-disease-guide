/* N-272 calculators: cmicalc, abdwallcalc, rshcalc, eacalc, biliarycalc. Sources on each page (European CMI guideline 2020/ESVS, Carnett/ACNES reviews, Berna classification, appendagitis CT reviews, Rome IV 2016/EPISOD). */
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
    cmicalc(el, U) {
      build(el, U, "Chronic mesenteric ischaemia suspicion", [["age", "Age (years)", "e.g. 68"], ["kg", "Weight loss (kg)", "e.g. 8"]], [["pp", "Pain 15–60 min after eating"], ["fear", "Fear of eating / eats less to avoid pain"], ["smoke", "Current or ex-smoker"], ["athero", "Coronary, carotid or peripheral arterial disease"], ["bruit", "Abdominal bruit"], ["neg", "Endoscopy/CT negative for cancer or ulcer"], ["acute", "Now constant severe pain, peritonism, raised lactate or bloody stool"]], (v, g) => {
        const a = v("age"), kg = v("kg"), L = [];
        if (!n(a) || a < 10 || a > 110 || !n(kg) || kg < 0 || kg > 80) return null;
        if (g("acute")) { L.push("EMERGENCY: possible acute-on-chronic mesenteric ischaemia — resuscitate, urgent CT angiography, vascular/IR for emergency revascularisation, heparin."); }
        let s = ["pp", "fear", "smoke", "athero", "bruit", "neg"].filter(g).length + (kg >= 5 ? 1 : 0) + (a >= 60 ? 1 : 0);
        const lvl = s >= 6 ? "HIGH" : s >= 4 ? "MODERATE" : "LOW";
        L.push("Features " + s + "/8 → " + lvl + " suspicion of CMI (indicative).");
        if (lvl !== "LOW") L.push("CT angiography (≤ 1 mm slices, arterial + portal venous phases); MRA if CTA contraindicated; duplex only to screen. Multidisciplinary consensus before revascularisation.");
        if (lvl !== "LOW") L.push("If significant stenosis + symptoms: prompt endovascular SMA stenting (open bypass for young/fit or failed stent); nutrition support if severely malnourished.");
        else L.push("Low suspicion: pursue other causes (malignancy, ulcer, gallstones, pancreatitis, functional).");
        if (g("smoke") || g("athero")) L.push("Secondary prevention: stop smoking, antiplatelet, high-intensity statin, BP/diabetes control.");
        return L;
      });
    },
    abdwallcalc(el, U) {
      build(el, U, "Abdominal wall pain likelihood", [["mo", "Duration (months)", "e.g. 6"]], [["carnett", "Carnett's sign positive (pain same/worse on tensing)"], ["spot", "Pain localised to fingertip-sized spot"], ["posture", "Worse with posture, coughing or twisting"], ["nomeal", "Not related to eating or bowel habit"], ["hyper", "Hyperalgesia / altered sensation on pinch"], ["scar", "Near surgical scar or hernia repair"], ["red", "Red flags: weight loss, GI bleeding, anaemia, fever, jaundice, age > 55 new"]], (v, g) => {
        const m = v("mo"), L = [];
        if (!n(m) || m < 0 || m > 600) return null;
        const s = ["carnett", "spot", "posture", "nomeal", "hyper", "scar"].filter(g).length + (g("carnett") ? 1 : 0);
        L.push("Score " + s + "/7 → " + (s >= 4 ? "abdominal wall pain LIKELY (ACNES commonest)." : s >= 2 ? "possible wall pain." : "visceral cause more likely."));
        if (g("red")) L.push("Red flags present: investigate visceral causes regardless of wall features.");
        if (s >= 4) L.push("Offer trigger-point injection of local anaesthetic (± steroid) at the tender spot — diagnostic and often therapeutic; reassure and avoid further tests.");
        if (s >= 4 && m >= 3) L.push("If recurs after 2–3 injections: pulsed radiofrequency or surgical anterior neurectomy (refractory ACNES).");
        if (g("scar")) L.push("Scar-related: consider ilioinguinal/iliohypogastric neuralgia or incisional hernia — ultrasound; pain clinic.");
        if (g("hyper")) L.push("Neuropathic features: topical lidocaine, amitriptyline or gabapentin.");
        return L;
      });
    },
    rshcalc(el, U) {
      build(el, U, "Rectus sheath haematoma severity", [["hb", "Haemoglobin (g/L)", "e.g. 98"], ["sbp", "Systolic BP (mmHg)", "e.g. 105"], ["hr", "Heart rate (/min)", "e.g. 108"], ["inr", "INR (1.0 if not on warfarin)", "e.g. 3.2"]], [["warf", "On warfarin"], ["doac", "On DOAC"], ["lmwh", "On heparin/LMWH"], ["mech", "Mechanical valve / very high thrombosis risk"], ["t3", "CT: extends to prevesical/peritoneal space (Berná III)"], ["blush", "CT: active contrast extravasation"]], (v, g) => {
        const hb = v("hb"), sbp = v("sbp"), hr = v("hr"), inr = v("inr"), L = [];
        if (!n(hb) || hb < 20 || hb > 220 || !n(sbp) || sbp < 40 || sbp > 260 || !n(hr) || hr < 20 || hr > 250 || !n(inr) || inr < 0.8 || inr > 20) return null;
        const unstable = sbp < 90 || hr > 120 || hb < 70;
        L.push(unstable || g("t3") || g("blush") ? "SEVERE (" + (g("t3") ? "Berná III" : "") + (unstable ? (g("t3") ? ", " : "") + "haemodynamic compromise/Hb " + hb : "") + (g("blush") ? ", active bleeding" : "") + "): resuscitate, cross-match, transfuse; IR embolisation of epigastric artery; surgery if fails." : "Likely Berná I–II: conservative — rest, paracetamol (no NSAIDs), serial Hb, treat cough.");
        if (g("warf")) L.push("Warfarin (INR " + inr + "): hold; " + (unstable || g("t3") || g("blush") ? "IV vitamin K 5–10 mg + PCC (or FFP)." : inr > 3 ? "vitamin K 1–2 mg orally/IV; recheck." : "observe INR."));
        if (g("doac")) L.push("DOAC: hold; if severe — idarucizumab (dabigatran) or andexanet/PCC (Xa inhibitors); check renal function.");
        if (g("lmwh")) L.push("Heparin/LMWH: stop; protamine if severe (partial reversal for LMWH); avoid abdominal injection sites later.");
        if (g("mech")) L.push("High thrombotic risk: involve haematology/cardiology; restart (heparin first) as soon as bleeding controlled.");
        else L.push("Plan anticoagulant restart once stable (days–weeks); review indication and dose.");
        if (hb < 80) L.push("Hb " + hb + " g/L: transfusion threshold 70–80 (higher with cardiac disease).");
        return L;
      });
    },
    eacalc(el, U) {
      build(el, U, "Epiploic appendagitis helper", [["temp", "Temperature (°C)", "e.g. 37.2"], ["wcc", "WCC (×10⁹/L)", "e.g. 9"], ["crp", "CRP (mg/L)", "e.g. 12"]], [["focal", "Pinpoint, very localised pain"], ["well", "Patient looks well, eating"], ["noGI", "No vomiting / bowel change"], ["ring", "CT/US: fatty lesion with hyperdense ring ± central dot, normal colon wall"], ["right", "Right-sided larger fatty mass (omental infarction pattern)"], ["worse", "Worsening pain after several days or peritonism"]], (v, g) => {
        const t = v("temp"), w = v("wcc"), c = v("crp"), L = [];
        if (!n(t) || t < 34 || t > 43 || !n(w) || w < 0.5 || w > 80 || !n(c) || c < 0 || c > 600) return null;
        const inflam = t >= 38 || w > 12 || c > 50;
        if (g("ring") || g("right")) L.push((g("right") ? "Omental infarction" : "Epiploic appendagitis") + " on imaging: conservative — NSAIDs (ibuprofen) ± paracetamol, no antibiotics, outpatient; resolves within ~2 weeks.");
        else if (["focal", "well", "noGI"].every(g) && !inflam) L.push("Clinical picture fits appendagitis/omental infarction — confirm with CT (or US) before discharge, as appendicitis/diverticulitis can look similar.");
        else L.push("Not typical — evaluate for appendicitis, diverticulitis, gynaecological or urological causes.");
        if (inflam) L.push("Marked inflammation (T " + t + ", WCC " + w + ", CRP " + c + "): reconsider diverticulitis/appendicitis or complication.");
        if (g("worse")) L.push("Worsening: re-image for abscess, obstruction or alternative diagnosis; surgical review (laparoscopy rarely needed).");
        L.push("Safety-net: return with fever, vomiting or increasing pain.");
        return L;
      });
    },
    biliarycalc(el, U) {
      build(el, U, "Functional biliary disorder helper", [["gbef", "CCK-HIDA gallbladder ejection fraction (%; 0 if not done)", "e.g. 25"], ["alt", "Peak ALT/AST during attack (× upper limit of normal)", "e.g. 1"], ["cbd", "Common bile duct diameter (mm)", "e.g. 5"]], [["typical", "Rome IV biliary pain (plateau, ≥ 30 min, not daily, disabling)"], ["stones", "Stones or sludge on US/EUS"], ["chole", "Previous cholecystectomy"], ["panc", "Recurrent idiopathic pancreatitis"], ["ibs", "IBS / functional dyspepsia features"], ["opioid", "Regular opioid use"]], (v, g) => {
        const ef = v("gbef"), alt = v("alt"), d = v("cbd"), L = [];
        if (!n(ef) || ef < 0 || ef > 100 || !n(alt) || alt < 0 || alt > 50 || !n(d) || d < 1 || d > 30) return null;
        if (g("stones")) { L.push("Stones/sludge present: this is gallstone disease, not a functional disorder — cholecystectomy/ERCP as indicated."); return L; }
        if (!g("typical")) L.push("Pain not typical biliary: consider functional dyspepsia, IBS, abdominal wall pain, peptic, cardiac causes.");
        if (g("panc")) L.push("Recurrent idiopathic pancreatitis: functional pancreatic sphincter disorder possible — EUS (microlithiasis, chronic pancreatitis), specialist ERCP decision.");
        if (g("chole")) {
          const obj = alt >= 2 || d > 8;
          L.push(obj ? "Post-cholecystectomy biliary pain with " + (alt >= 2 ? "raised enzymes (" + alt + "× ULN)" : "") + (alt >= 2 && d > 8 ? " and " : "") + (d > 8 ? "dilated duct (" + d + " mm)" : "") + ": functional biliary sphincter disorder — MRCP/EUS, then ERCP sphincterotomy in expert centre (rectal indometacin + pancreatic stent)." : "Post-cholecystectomy pain with normal enzymes and duct: NO ERCP (EPISOD: sphincterotomy = sham) — neuromodulator (low-dose amitriptyline/duloxetine), treat overlap.");
        } else if (g("typical")) {
          L.push("Functional gallbladder disorder possible (no stones; exclude microlithiasis with EUS)." + (ef > 0 ? " GBEF " + ef + "%" + (ef < 40 ? " — low, supports diagnosis." : " — normal, weakens case for surgery.") : ""));
          L.push("Cholecystectomy may be considered for frequent disabling typical pain (benefit uncertain, high placebo response) — shared decision.");
        }
        if (g("ibs")) L.push("Overlap IBS/dyspepsia: treat these; neuromodulators help.");
        if (g("opioid")) L.push("Opioids cause sphincter of Oddi spasm — reduce if possible.");
        return L;
      });
    }
  });
})();
