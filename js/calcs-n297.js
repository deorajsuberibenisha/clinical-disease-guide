/* N-297 calculators: mmncalc, hnppcalc, wingcalc, nmtcalc, susaccalc. Sources on each page (EFNS/PNS MMN, GeneReviews HNPP, scapular winging reviews recalled, PNH reviews recalled, Susac reviews). */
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
    mmncalc(el, U) {
      build(el, U, "MMN criteria tool", [["age", "Age at onset (years)", "e.g. 38"], ["months", "Duration (months)", "e.g. 24"], ["nerves", "Number of nerves with weakness", "e.g. 2"]], [["asym", "Asymmetric limb weakness, slowly progressive/stepwise"], ["nosens", "No objective sensory abnormality"], ["umn", "Upper motor neurone signs"], ["bulbar", "Bulbar involvement"], ["cb", "Motor conduction block on NCS (definite/probable)"], ["gm1", "IgM anti-GM1 positive"], ["us", "Nerve enlargement on ultrasound/MRI"], ["ivig", "Objective improvement after IVIG"]], (v, g) => {
        const a = v("age"), m = v("months"), nn = v("nerves"), L = [];
        if (!n(a) || a < 5 || a > 100 || !n(m) || m < 0 || m > 600 || !n(nn) || nn < 0 || nn > 20) return null;
        if (g("umn") || g("bulbar")) { L.push("UMN or bulbar signs exclude MMN — evaluate for MND (EMG, MRI)."); return L; }
        const core = g("asym") && g("nosens") && nn >= 2 && m >= 1;
        const sup = [g("gm1"), g("us"), g("ivig")].filter(Boolean).length;
        L.push("Clinical core " + (core ? "met" : "not met") + "; supportive features " + sup + "/3 (+ CSF).");
        if (core && g("cb")) L.push("Definite/probable MMN (EFNS/PNS): IVIG 2 g/kg over 2–5 days, then maintenance titrated to grip/MRC.");
        else if (core) L.push("Possible MMN: repeat/extended NCS for conduction block, anti-GM1, nerve ultrasound; IVIG trial if supportive.");
        else L.push("Criteria not met: consider radiculopathy, entrapment, HNPP, CIDP variants.");
        L.push("Avoid corticosteroids (may worsen MMN).");
        if (m > 60) L.push("Long duration: axonal loss risk — treat promptly.");
        return L;
      });
    },
    hnppcalc(el, U) {
      build(el, U, "HNPP likelihood tool", [["age", "Age (years)", "e.g. 30"], ["episodes", "Number of compression palsy episodes", "e.g. 2"]], [["trivial", "Followed minor pressure (leg crossing, leaning, sleep)"], ["painless", "Painless onset"], ["fhx", "Family history of similar palsies"], ["multi", "NCS: slowing at entrapment sites incl. asymptomatic nerves"], ["recover", "Previous episodes recovered fully"], ["painful", "Severe pain before weakness"], ["del", "PMP22 deletion confirmed"]], (v, g) => {
        const a = v("age"), e = v("episodes"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(e) || e < 0 || e > 100) return null;
        let s = (e >= 2 ? 2 : e) + (g("trivial") ? 1 : 0) + (g("painless") ? 1 : 0) + (g("fhx") ? 2 : 0) + (g("multi") ? 2 : 0) + (g("recover") ? 1 : 0);
        if (g("del")) { L.push("HNPP confirmed (PMP22 deletion)."); }
        else L.push("Score " + s + "/9: HNPP " + (s >= 6 ? "LIKELY — PMP22 deletion/duplication testing." : s >= 3 ? "possible — bilateral multi-nerve NCS." : "unlikely — isolated entrapment more likely."));
        if (g("painful")) L.push("Pain-first then weakness suggests neuralgic amyotrophy rather than HNPP.");
        if (g("del") || s >= 6) L.push("Advice: avoid prolonged leg crossing/squatting, elbow pads, wrist splints, theatre positioning alert, avoid vincristine; AFO for foot drop; genetic counselling (50% offspring risk).");
        return L;
      });
    },
    wingcalc(el, U) {
      build(el, U, "Scapular winging tool", [["age", "Age (years)", "e.g. 30"], ["months", "Months since onset", "e.g. 3"]], [["medial", "Medial border winging, worse on wall push-up"], ["lateral", "Lateral winging/shoulder drop, weak shrug"], ["neck", "Recent neck lymph node biopsy/dissection"], ["axilla", "Axillary surgery/chest drain/heavy backpack"], ["pain", "Severe shoulder pain preceded weakness"], ["bilat", "Bilateral winging"], ["face", "Facial weakness"], ["emgrec", "EMG shows reinnervation"]], (v, g) => {
        const a = v("age"), m = v("months"), L = [];
        if (!n(a) || a < 1 || a > 100 || !n(m) || m < 0 || m > 600) return null;
        if (g("bilat") || g("face")) L.push("Bilateral winging/facial weakness: facioscapulohumeral dystrophy — CK, genetics.");
        if (g("medial")) L.push("Medial winging: serratus anterior/long thoracic nerve" + (g("axilla") ? " (compression/surgical cause likely)." : "."));
        if (g("lateral")) L.push("Lateral winging: trapezius/spinal accessory nerve" + (g("neck") ? " — iatrogenic injury likely: EMG and early exploration (< 6 months)." : "."));
        if (g("pain")) L.push("Pain-first onset: neuralgic amyotrophy (Parsonage–Turner).");
        if (m >= 0 && m < 1) L.push("EMG best after 3–4 weeks.");
        if (g("medial") && !g("bilat")) L.push(m < 12 ? "Physiotherapy (scapular stabilisation) ± brace; most recover 6–24 months." : g("emgrec") ? "Reinnervating — continue rehabilitation." : "Persistent > 12 months without reinnervation: consider pectoralis major transfer.");
        if (g("lateral") && m >= 12 && !g("emgrec")) L.push("Persistent trapezius palsy: Eden–Lange transfer.");
        if (!L.length) L.push("Tick features.");
        return L;
      });
    },
    nmtcalc(el, U) {
      build(el, U, "Nerve hyperexcitability tool", [["age", "Age (years)", "e.g. 50"], ["ck", "CK (U/L)", "e.g. 250"]], [["myok", "Myokymia (visible rippling)"], ["cramps", "Cramps/stiffness"], ["fasc", "Fasciculations"], ["sweat", "Hyperhidrosis"], ["weak", "Objective weakness/wasting"], ["umn", "Upper motor neurone signs"], ["cns", "Insomnia, confusion, hallucinations, dysautonomia"], ["emg", "EMG neuromyotonic/myokymic discharges"], ["thym", "Thymoma or myasthenia"]], (v, g) => {
        const a = v("age"), c = v("ck"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(c) || c < 0 || c > 100000) return null;
        if (g("weak") || g("umn")) L.push("Weakness/wasting or UMN signs: exclude MND (EMG denervation, MRI).");
        if (g("cns")) L.push("MORVAN syndrome features: urgent CASPR2/LGI1, CT chest, immunotherapy; ECG monitoring.");
        if (g("emg")) L.push("Neuromyotonia confirmed (EMG): CASPR2/LGI1, AChR antibodies, CT chest.");
        else if (g("myok") || (g("cramps") && g("fasc"))) L.push((g("myok") ? "Neuromyotonia possible" : "Cramp–fasciculation syndrome possible") + ": EMG, electrolytes (Ca, Mg), TSH.");
        if (g("thym")) L.push("Thymoma/myasthenia association — paraneoplastic; treat tumour.");
        if (c > 1000) L.push("CK " + c + " markedly raised: consider myopathy.");
        if (g("cramps") || g("myok")) L.push("Symptomatic: carbamazepine, gabapentin/pregabalin; immunotherapy (IVIG, PLEX, steroids) if antibody-positive/severe.");
        if (!L.length) L.push("Tick features.");
        return L;
      });
    },
    susaccalc(el, U) {
      build(el, U, "Susac assessment tool", [["age", "Age (years)", "e.g. 30"], ["weeks", "Weeks since first symptom", "e.g. 4"]], [["enc", "Encephalopathy (headache, confusion, cognitive/psychiatric change)"], ["cc", "Central corpus callosum lesions on MRI"], ["brao", "Branch retinal artery occlusion / FA wall hyperfluorescence"], ["hl", "Sensorineural hearing loss (low-mid frequency)"], ["vert", "Tinnitus/vertigo"], ["ms", "Ovoid periventricular lesions/oligoclonal bands typical of MS"], ["relapse", "Relapse on steroid taper"]], (v, g) => {
        const a = v("age"), w = v("weeks"), L = [];
        if (!n(a) || a < 1 || a > 100 || !n(w) || w < 0 || w > 2000) return null;
        const brain = g("enc") || g("cc"), eye = g("brao"), ear = g("hl") || g("vert");
        const cnt = [brain, eye, ear].filter(Boolean).length;
        L.push("Triad elements " + cnt + "/3 (brain " + (brain ? "✓" : "–") + ", retina " + (eye ? "✓" : "–") + ", ear " + (ear ? "✓" : "–") + ").");
        if (cnt === 3) L.push("Definite Susac syndrome: start IV methylprednisolone + IVIG now; consider rituximab/cyclophosphamide if severe.");
        else if (cnt === 2) L.push("Probable Susac: complete MRI (sagittal FLAIR), fluorescein angiography, audiometry; treat without waiting for the full triad.");
        else if (cnt === 1) L.push("Screen the other systems: " + (!brain ? "MRI " : "") + (!eye ? "fluorescein angiography " : "") + (!ear ? "audiometry" : ""));
        if (g("ms") && !g("cc")) L.push("Features favour MS — but callosal centre lesions would favour Susac.");
        if (g("relapse")) L.push("Relapse: escalate (rituximab/cyclophosphamide), maintenance mycophenolate/azathioprine.");
        if (a > 50) L.push("Age > 50 unusual — consider vasculitis/embolic disease.");
        return L;
      });
    }
  });
})();
