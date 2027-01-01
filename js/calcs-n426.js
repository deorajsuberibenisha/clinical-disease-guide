/* N-426 calculators: sulfcalc, baxcalc, gfcalc, cadiscalc, degoscalc */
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
    sulfcalc(el, U) {
      build(el, U, "Saturation gap", [["spo2", "SpO₂ by pulse oximeter (%)", "e.g. 86"], ["pao2", "PaO₂ on blood gas (kPa)", "e.g. 12"], ["met", "Co-oximeter 'methaemoglobin' (%)", "e.g. 8"]], [["cyan", "Grey-blue skin with comfortable breathing"], ["brown", "Blood stays brown on shaking in air"], ["mb", "Already given methylene blue"], ["resp", "No fall after methylene blue"], ["drug", "Taking a sulfonamide, dapsone, metoclopramide or phenazopyridine"], ["g6pd", "Known G6PD deficiency"]], (v, g) => {
        const s = v("spo2"), p = v("pao2"), m = v("met"), L = [];
        if (!n(s) || s < 1 || s > 100 || !n(p) || p < 1 || p > 90 || !n(m) || m < 0 || m > 100) return null;
        const gap = p >= 10 && s < 94;
        L.push(gap ? "Saturation gap: PaO₂ " + p + " kPa is normal while SpO₂ is " + s + "% — suspect a dyshaemoglobin." : "No clear saturation gap (SpO₂ " + s + "%, PaO₂ " + p + " kPa): look for a respiratory or cardiac cause.");
        if (m > 1.5) L.push("Co-oximeter reports " + m + "% — remember sulfhaemoglobin is read as methaemoglobin by most analysers.");
        if (g("mb") && g("resp")) L.push("No response to methylene blue: sulfhaemoglobinaemia is likely — the change is irreversible.");
        else if (!g("mb") && m > 15) L.push("Consider a methylene blue trial (not in G6PD deficiency): a fall confirms methaemoglobinaemia.");
        if (g("g6pd")) L.push("G6PD deficiency: do not give methylene blue.");
        if (g("drug")) L.push("Stop the suspected agent and record it as a lifelong avoid.");
        if (g("brown") || g("cyan")) L.push("Give oxygen, observe; colour clears over the red cell lifespan (~90 days).");
        if (s < 80 && g("resp")) L.push("Severe and symptomatic: discuss exchange transfusion with a specialist.");
        return L;
      });
    },
    baxcalc(el, U) {
      build(el, U, "Baxter neuropathy vs plantar fasciitis", [["mo", "Duration of heel pain (months)", "e.g. 9"], ["pain", "Worst pain score (0–10)", "e.g. 7"]], [["first", "Worst pain on the first steps of the morning"], ["act", "Worse after prolonged standing or running"], ["med", "Tender deep and medial, 1–2 cm from the medial tubercle"], ["burn", "Burning or pain radiating to the outer heel"], ["numb", "Numbness of the sole"], ["block", "Pain relieved by a local nerve block"]], (v, g) => {
        const m = v("mo"), p = v("pain"), L = [];
        if (!n(m) || m < 0 || m > 600 || !n(p) || p < 0 || p > 10) return null;
        if (g("numb")) L.push("Numb sole: think tarsal tunnel syndrome or neuropathy rather than Baxter nerve (a motor branch).");
        let s = 0; if (g("act")) s += 1; if (!g("first")) s += 1; if (g("med")) s += 1; if (g("burn")) s += 1; if (g("block")) s += 2;
        L.push(s >= 3 ? "Features favour Baxter (inferior calcaneal) nerve entrapment (score " + s + ")." : "Features favour plantar fasciitis — continue standard care.");
        L.push(m >= 6 ? "Pain for " + m + " months: reassess the diagnosis; MRI for abductor digiti minimi fatty atrophy, consider a diagnostic block." : "Under 6 months: stretching, cushioned heel, orthoses, weight management first.");
        if (p >= 7) L.push("Severe pain: add " + "gabapentin or amitriptyline; consider ultrasound-guided injection.");
        if (m >= 12 && s >= 3) L.push("Failed conservative care: refer for nerve release (often with plantar fascia release).");
        return L;
      });
    },
    gfcalc(el, U) {
      build(el, U, "Granuloma faciale", [["mm", "Largest plaque size (mm)", "e.g. 20"], ["mo", "Duration (months)", "e.g. 12"]], [["biop", "Biopsy confirmed (Grenz zone, eosinophils)"], ["face", "On the face"], ["grow", "Growing, ulcerating or bleeding"], ["top", "Already tried topical tacrolimus/steroid for 3 months"], ["many", "More than one plaque"], ["cosm", "Causing distress"]], (v, g) => {
        const s = v("mm"), m = v("mo"), L = [];
        if (!n(s) || s < 1 || s > 300 || !n(m) || m < 0 || m > 600) return null;
        if (g("grow")) { L.push("Growing or ulcerating: biopsy (or repeat biopsy) to exclude basal cell carcinoma, lymphoma or cutaneous TB before treating."); return L; }
        if (!g("biop")) { L.push("Biopsy first: lupus, sarcoid, lymphoma and cutaneous TB look the same clinically."); return L; }
        L.push("Confirmed granuloma faciale, " + s + " mm for " + m + " month(s)" + (g("face") ? " on the face." : " (extrafacial — less common)."));
        L.push(g("top") ? "Topicals failed: intralesional steroid ± cryotherapy, pulsed-dye laser, or dapsone under specialist care." : "Start topical tacrolimus or a potent topical steroid and review at 3 months.");
        if (g("many")) L.push("Multiple plaques: topical therapy across all lesions; laser if resistant.");
        if (g("cosm")) L.push("Discuss options and the risks of scarring and recurrence before any ablative treatment.");
        L.push("Sun protection; explain the relapsing course.");
        return L;
      });
    },
    cadiscalc(el, U) {
      build(el, U, "Cystic adventitial disease", [["rest", "Resting ankle-brachial index", "e.g. 1"], ["post", "Ankle-brachial index after exercise", "e.g. 0.5"], ["age", "Age (years)", "e.g. 35"]], [["risk", "Smoking, diabetes or known atherosclerosis"], ["flex", "Pulses disappear on knee flexion"], ["cyst", "Duplex shows cysts in the artery wall"], ["hour", "Hourglass/scimitar stenosis on imaging"], ["acute", "Acute pain, pallor and pulselessness"], ["athlete", "Young athlete, symptoms on plantarflexion"]], (v, g) => {
        const r = v("rest"), p = v("post"), a = v("age"), L = [];
        if (!n(r) || r < 0 || r > 1.6 || !n(p) || p < 0 || p > 1.6 || !n(a) || a < 5 || a > 100) return null;
        if (g("acute")) { L.push("Acute limb ischaemia: immediate vascular surgical referral."); return L; }
        L.push(r >= 0.9 && p < 0.9 ? "Normal resting index (" + r + ") falling to " + p + " after exercise: positional or dynamic arterial compression." : r < 0.9 ? "Resting index " + r + " is already reduced: established arterial disease." : "Indices normal before and after exercise: look for another cause.");
        if (g("flex")) L.push("Pulses lost on knee flexion: supports popliteal compression.");
        if (g("athlete")) L.push("Young athlete with plantarflexion symptoms: popliteal artery entrapment is the main alternative — MRI in stress positions.");
        L.push(g("cyst") || g("hour") ? "Cysts in the wall or an hourglass stenosis: cystic adventitial disease — refer for excision of the cyst and adventitia with ligation of any joint stalk." : "Arrange duplex ultrasound and MR angiography of the popliteal artery.");
        if (!g("risk") && a < 50) L.push("Young with no risk factors: do not label as atherosclerosis.");
        L.push("Aspiration alone gives short-lived relief and usually recurs.");
        return L;
      });
    },
    degoscalc(el, U) {
      build(el, U, "Degos disease involvement", [["les", "Number of skin lesions", "e.g. 12"], ["mo", "Duration (months)", "e.g. 8"]], [["typ", "Porcelain-white atrophic centre with red rim"], ["biop", "Biopsy shows wedge-shaped dermal necrosis"], ["abdo", "Abdominal pain or bleeding"], ["neuro", "Stroke, seizures or cranial nerve signs"], ["eye", "Visual symptoms"], ["aps", "Antiphospholipid antibodies or ANA positive"]], (v, g) => {
        const k = v("les"), m = v("mo"), L = [];
        if (!n(k) || k < 1 || k > 1000 || !n(m) || m < 0 || m > 600) return null;
        if (g("aps")) L.push("Positive antibodies: exclude antiphospholipid syndrome and lupus first — they are far commoner.");
        if (!g("biop")) L.push("Take a deep wedge biopsy of an early lesion; a shallow shave will miss it.");
        const sys = ["abdo", "neuro", "eye"].filter(x => g(x));
        L.push(sys.length ? "Systemic involvement (" + sys.length + " system(s)): urgent specialist referral — eculizumab early, usually with treprostinil." : "Skin-limited so far (" + k + " lesion(s) over " + m + " month(s)): monitor gut, brain and eye regularly.");
        if (g("abdo")) L.push("Abdominal symptoms: treat as possible bowel infarction — urgent imaging and laparoscopy.");
        if (g("neuro")) L.push("Neurological signs: brain MRI, neurology review.");
        if (g("eye")) L.push("Visual symptoms: fundus fluorescein angiography.");
        if (g("typ")) L.push("Typical lesion morphology supports the diagnosis.");
        L.push("Steroids and immunosuppressants have not helped and may worsen outcomes.");
        return L;
      });
    }
  });
})();
