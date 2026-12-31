/* N-371 calculators: vadcalc, tdcalc, sijcalc, gtpscalc, malletcalc. Sources on each page (NICE NG97, APA TD, SIJ reviews, LEAP trial, mallet finger review). */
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
    vadcalc(el, U) {
      build(el, U, "Vascular vs other dementia pattern", [["moca", "MoCA score (/30)", "e.g. 19"], ["age", "Age (years)", "e.g. 72"]], [["stroke", "Previous stroke/TIA or infarcts on scan"], ["step", "Stepwise decline"], ["exec", "Slowness, poor planning, apathy more than memory loss"], ["mem", "Early, prominent memory loss"], ["gait", "Gait disturbance or early urinary symptoms"], ["park", "Visual hallucinations, fluctuation or parkinsonism"], ["mood", "Low mood"]], (v, g) => {
        const m = v("moca"), a = v("age"), L = [];
        if (!n(m) || m < 0 || m > 30 || !n(a) || a < 18 || a > 110) return null;
        L.push(m >= 26 ? "MoCA " + m + ": no clear cognitive impairment — repeat if concern persists." : m >= 18 ? "MoCA " + m + ": mild cognitive impairment/mild dementia range — assess function." : "MoCA " + m + ": moderate impairment.");
        const vas = [g("stroke"), g("step"), g("exec"), g("gait")].filter(Boolean).length;
        if (g("park")) L.push("Hallucinations/fluctuation/parkinsonism: consider dementia with Lewy bodies — avoid antipsychotics; cholinesterase inhibitor helps.");
        if (vas >= 2 && g("mem")) L.push("Mixed vascular + Alzheimer pattern likely: treat vascular risk AND consider cholinesterase inhibitor.");
        else if (vas >= 2) L.push("Vascular pattern: control BP, statin, antiplatelet (ischaemic stroke), anticoagulate AF, stop smoking; cholinesterase inhibitors not routinely helpful.");
        else if (g("mem")) L.push("Memory-led pattern: Alzheimer disease more likely — memory clinic, cholinesterase inhibitor.");
        if (a < 60 && g("stroke")) L.push("Young with strokes: consider CADASIL, vasculitis, antiphospholipid syndrome.");
        if (g("mood")) L.push("Treat depression — it worsens cognition and function.");
        L.push("Bloods (B12, TSH, glucose, U&E), CT/MRI brain, ECG.");
        return L;
      });
    },
    tdcalc(el, U) {
      build(el, U, "Tardive dyskinesia review", [["aims", "AIMS total (items 1–7, 0–28)", "e.g. 8"], ["yrs", "Years on antipsychotic/metoclopramide", "e.g. 5"]], [["anti", "Taking an anticholinergic (e.g. trihexyphenidyl)"], ["fga", "First-generation antipsychotic or depot"], ["meto", "Taking metoclopramide"], ["dis", "Movements disabling or distressing"], ["liver", "Hepatic impairment"], ["suic", "Active suicidal thoughts or untreated depression"]], (v, g) => {
        const s = v("aims"), y = v("yrs"), L = [];
        if (!n(s) || s < 0 || s > 28 || !n(y) || y < 0 || y > 80) return null;
        const sev = s >= 14 ? "severe" : s >= 7 ? "moderate" : s >= 3 ? "mild" : "minimal/none";
        L.push("AIMS " + s + ": " + sev + " involuntary movements (rate item-by-item; any item ≥ 2 in two areas or ≥ 3 in one suggests TD).");
        if (sev === "minimal/none") { L.push("No TD now: repeat AIMS every 6–12 months (3–6 if high risk)."); return L; }
        if (g("anti")) L.push("Stop/taper the anticholinergic — it worsens TD.");
        if (g("meto")) L.push("Stop metoclopramide.");
        if (g("fga")) L.push("Review antipsychotic: lowest effective dose; consider switching to clozapine or quetiapine (planned, not abrupt).");
        if (sev !== "mild" || g("dis")) {
          if (g("suic")) L.push("VMAT2 inhibitors contraindicated with active suicidality/untreated depression — treat mood first.");
          else L.push("Refer for VMAT2 inhibitor: " + (g("liver") ? "valbenazine (tetrabenazine/deutetrabenazine contraindicated in hepatic impairment)." : "valbenazine or deutetrabenazine."));
        } else L.push("Mild TD: VMAT2 inhibitor optional by preference; monitor.");
        return L;
      });
    },
    sijcalc(el, U) {
      build(el, U, "Sacroiliac joint pain likelihood", [["age", "Age (years)", "e.g. 38"]], [["faber", "FABER reproduces pain"], ["comp", "Compression positive"], ["dist", "Distraction positive"], ["thrust", "Thigh thrust positive"], ["gaen", "Gaenslen positive"], ["infl", "Morning stiffness > 30 min, better with exercise"], ["fever", "Fever, injecting drugs or recent bacteraemia"], ["preg", "Pregnant or recently delivered"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 10 || a > 110) return null;
        if (g("fever")) L.push("Possible septic sacroiliitis: urgent MRI, blood cultures, CRP.");
        const k = ["faber", "comp", "dist", "thrust", "gaen"].filter(x => g(x)).length;
        L.push(k + "/5 provocation tests positive: " + (k >= 3 ? "SIJ pain plausible." : "SIJ pain less likely — look for lumbar or hip source."));
        if (g("infl") && a < 45) L.push("Inflammatory back pain features: CRP, HLA-B27, MRI sacroiliac joints; rheumatology for axial spondyloarthritis.");
        if (k >= 3) L.push(g("preg") ? "Pelvic girdle pain: physiotherapy, SI belt; avoid NSAIDs in pregnancy." : "Physiotherapy (stabilising exercise), short NSAID course, SI belt; guided injection or radiofrequency if > 3 months.");
        return L;
      });
    },
    gtpscalc(el, U) {
      build(el, U, "Lateral hip pain assessment", [["wks", "Duration (weeks)", "e.g. 12"], ["nrs", "Pain score (0–10)", "e.g. 6"]], [["tender", "Tender over greater trochanter"], ["side", "Pain lying on the affected side"], ["sls", "Pain standing on one leg 30 s"], ["rot", "Reduced/painful hip rotation"], ["weak", "Weak abduction / Trendelenburg gait"], ["below", "Pain radiates below knee with numbness"]], (v, g) => {
        const w = v("wks"), p = v("nrs"), L = [];
        if (!n(w) || w < 0 || w > 1040 || !n(p) || p < 0 || p > 10) return null;
        const gt = [g("tender"), g("side"), g("sls")].filter(Boolean).length;
        if (g("rot")) L.push("Reduced hip rotation: consider hip osteoarthritis or AVN — X-ray hip.");
        if (g("below")) L.push("Pain below knee with numbness: consider lumbar radiculopathy.");
        if (gt >= 2) {
          L.push("Greater trochanteric pain syndrome likely: education (no leg crossing, pillow between knees, avoid hip hanging) + progressive gluteal strengthening 8–12 weeks.");
          if (p >= 7) L.push("Severe pain (" + p + "/10): steroid injection to allow exercise (short-term relief).");
          if (g("weak") || w > 26) L.push("Weakness or > 6 months: ultrasound/MRI for gluteal tendon tear; orthopaedic opinion.");
        } else L.push("Pattern not typical for GTPS: examine spine, SIJ and hip joint.");
        return L;
      });
    },
    malletcalc(el, U) {
      build(el, U, "Mallet finger plan", [["days", "Days since injury", "e.g. 3"], ["frag", "Fracture fragment (% of joint surface; 0 if none)", "e.g. 0"]], [["sub", "Volar subluxation of distal phalanx on X-ray"], ["open", "Open wound or nail bed injury"], ["child", "Child (open growth plate)"], ["bent", "Tip bent during splinting"]], (v, g) => {
        const d = v("days"), f = v("frag"), L = [];
        if (!n(d) || d < 0 || d > 3650 || !n(f) || f < 0 || f > 100) return null;
        if (g("open")) L.push("Open injury" + (g("child") ? " (possible Seymour fracture)" : "") + ": washout, antibiotics, hand surgery.");
        if (g("sub") || f > 33) L.push((f > 33 ? "Large fragment (" + f + "%)" : "Fracture") + (g("sub") ? " with volar subluxation" : "") + ": hand surgery referral for fixation.");
        else {
          const wk = f > 0 ? 6 : 8;
          L.push((f > 0 ? "Bony" : "Soft-tissue") + " mallet: continuous DIP extension splint " + wk + " weeks, PIP free; then night splint 2–4 weeks.");
          if (d > 84) L.push("Late (" + d + " days): splinting still worth trying; refer if lag persists.");
          if (g("bent")) L.push("Tip bent during splinting: restart the " + wk + "-week period.");
        }
        L.push("Teach splint change with fingertip held straight on a table; check skin at 2 weeks.");
        return L;
      });
    }
  });
})();
