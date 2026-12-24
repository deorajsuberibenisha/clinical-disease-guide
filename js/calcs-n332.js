/* N-332 calculators: csvvcalc, uvcalc, dilcalc, palincalc, kimuracalc. Sources on each page (CSVV reviews, urticarial vasculitis reviews, DILE reviews, palindromic rheumatism reviews, Kimura reviews). */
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
    csvvcalc(el, U) {
      build(el, U, "Cutaneous vasculitis tool", [["temp", "Temperature (°C)", "e.g. 37.0"], ["cr", "Creatinine (µmol/L)", "e.g. 80"]], [["unwell", "Unwell / hypotensive / rapidly spreading"], ["drug", "New drug in last 1–3 weeks"], ["haem", "Haematuria or proteinuria on dip"], ["abdo", "Abdominal pain / GI bleeding"], ["lung", "Haemoptysis / sinus / neuropathy"], ["ulcer", "Ulcers / nodules / livedo"]], (v, g) => {
        const t = v("temp"), c = v("cr"), L = [];
        if (!n(t) || t < 30 || t > 44 || !n(c) || c < 10 || c > 2000) return null;
        if (g("unwell") || t >= 38.5) L.push("Febrile/unwell with purpura: treat as meningococcal or other sepsis first (blood cultures, IV antibiotics).");
        const sys = [g("haem"), g("abdo"), g("lung"), c > 120].filter(Boolean).length;
        if (g("haem") || c > 120) L.push("Renal involvement: urgent nephrology; consider renal biopsy (IgA vasculitis/ANCA).");
        if (g("lung")) L.push("Lung/ENT/nerve features: ANCA vasculitis — urgent ANCA and specialist.");
        if (g("ulcer")) L.push("Ulcers/nodules/livedo suggest medium-vessel disease: deep biopsy, consider PAN/cryoglobulins.");
        if (g("drug")) L.push("Stop the likely culprit drug.");
        L.push(sys ? sys + " systemic feature(s): full vasculitis screen; steroids per specialist." : "Skin-limited: deep punch biopsy + DIF, basic screen; supportive care (rest, elevation, compression); urine dip at follow-up.");
        return L;
      });
    },
    uvcalc(el, U) {
      build(el, U, "Urticarial vasculitis tool", [["hrs", "Typical wheal duration (hours)", "e.g. 36"]], [["burn", "Burning/pain more than itch"], ["bruise", "Leaves bruising/pigmentation"], ["ahfail", "No response to high-dose antihistamine"], ["lowc", "Low C3/C4 or C1q"], ["systemic", "Arthritis, abdominal pain, dyspnoea or eye inflammation"]], (v, g) => {
        const h = v("hrs"), L = [];
        if (!n(h) || h < 0 || h > 500) return null;
        const pts = (h > 24 ? 1 : 0) + ["burn", "bruise", "ahfail"].filter(g).length;
        L.push(pts >= 2 ? "Features favour urticarial vasculitis (" + pts + "/4): skin biopsy, C3/C4/C1q, ANA." : (h > 24 ? "Long-lasting wheals alone (1/4): biopsy if persistent or if bruising, burning or antihistamine failure develop." : "Features favour ordinary urticaria (wheals < 24 h)."));
        if (g("lowc")) L.push("Hypocomplementaemic: screen for SLE (dsDNA, urinalysis) and systemic involvement; hydroxychloroquine first-line choice.");
        if (g("systemic")) L.push("Systemic features: rheumatology; consider steroids then steroid-sparing agent.");
        if (pts >= 2 && !g("lowc") && !g("systemic")) L.push("Skin-limited: antihistamine + colchicine or dapsone (check G6PD).");
        return L;
      });
    },
    dilcalc(el, U) {
      build(el, U, "Drug-induced lupus tool", [["months", "Months on suspect drug", "e.g. 12"]], [["hyd", "Hydralazine or procainamide"], ["inh", "Isoniazid / minocycline"], ["tnf", "Anti-TNF / interferon"], ["ana", "ANA positive"], ["histone", "Anti-histone positive"], ["renal", "Haematuria/proteinuria or neuro features"]], (v, g) => {
        const m = v("months"), L = [];
        if (!n(m) || m < 0 || m > 600) return null;
        const drug = g("hyd") || g("inh") || g("tnf");
        if (!drug) { L.push("No classic culprit drug ticked: consider idiopathic SLE; review all medicines (PPIs, thiazides, terbinafine for cutaneous lupus)."); return L; }
        L.push(g("ana") && (g("histone") || g("tnf")) ? "Pattern consistent with drug-induced lupus." : "Check ANA and anti-histone" + (g("tnf") ? " and dsDNA (anti-TNF lupus is dsDNA-positive)." : "."));
        if (m < 1) L.push("Short exposure (< 1 month) makes DIL less likely — usually months to years.");
        L.push("Stop the culprit" + (g("inh") ? " (isoniazid: only with TB team plan)" : "") + "; symptoms usually settle in weeks; NSAID/short steroid if needed.");
        if (g("renal") || g("hyd")) L.push(g("renal") ? "Renal/neuro features: urgent specialist — consider ANCA vasculitis (hydralazine) or idiopathic SLE." : "Hydralazine: check urinalysis and ANCA.");
        return L;
      });
    },
    palincalc(el, U) {
      build(el, U, "Palindromic rheumatism tool", [["attacks", "Attacks per year", "e.g. 8"], ["dur", "Usual attack duration (days)", "e.g. 2"]], [["normal", "Joints normal between attacks"], ["ccp", "Anti-CCP positive"], ["rf", "RF positive"], ["hand", "Hand/wrist involvement"], ["crystal", "Crystals or infection found"]], (v, g) => {
        const a = v("attacks"), d = v("dur"), L = [];
        if (!n(a) || a < 0 || a > 365 || !n(d) || d < 0 || d > 60) return null;
        if (g("crystal")) { L.push("Crystals/infection found: not palindromic rheumatism — treat gout/CPPD/septic arthritis."); return L; }
        if (d > 7 || !g("normal")) { L.push("Attacks > 7 days or persistent synovitis: evaluate for RA or other inflammatory arthritis."); return L; }
        L.push("Pattern fits palindromic rheumatism.");
        const risk = (g("ccp") ? 2 : 0) + (g("rf") ? 1 : 0) + (g("hand") ? 1 : 0);
        L.push("Progression risk: " + (risk >= 3 ? "high" : risk >= 1 ? "moderate" : "lower") + " (anti-CCP strongest predictor).");
        L.push(risk >= 2 || a >= 6 ? "Consider hydroxychloroquine; NSAIDs for attacks; rheumatology follow-up." : "NSAIDs for attacks; review if frequency increases.");
        return L;
      });
    },
    kimuracalc(el, U) {
      build(el, U, "Kimura disease tool", [["age", "Age (years)", "e.g. 28"], ["eos", "Eosinophils (×10⁹/L)", "e.g. 1.5"], ["upcr", "Urine protein:creatinine (mg/mmol)", "e.g. 20"]], [["mass", "Painless head/neck subcutaneous mass"], ["ige", "Raised IgE"], ["asian", "East/South/South-East Asian man"], ["biopsy", "Excision biopsy consistent"], ["parasite", "Stool parasites found"]], (v, g) => {
        const a = v("age"), e = v("eos"), p = v("upcr"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(e) || e < 0 || e > 100 || !n(p) || p < 0 || p > 3000) return null;
        if (g("parasite")) L.push("Parasites found: treat infection and recheck eosinophils.");
        const pts = [g("mass"), e >= 0.5, g("ige"), g("asian"), a < 45].filter(Boolean).length;
        L.push(g("biopsy") ? "Biopsy-confirmed Kimura disease." : pts >= 4 ? "Picture suggests Kimura disease (" + pts + "/5): excision biopsy to exclude lymphoma/IgG4-RD." : "Atypical: broaden differential (lymphoma, IgG4-RD, TB, salivary tumour).");
        if (p >= 300) L.push("Nephrotic-range proteinuria: nephrology, steroids.");
        else if (p >= 30) L.push("Proteinuria present: nephrology review.");
        if (g("biopsy")) L.push("Symptomatic: steroids (relapse common on taper) or surgery/radiotherapy for local masses; steroid-sparing agent if relapsing.");
        return L;
      });
    }
  });
})();
