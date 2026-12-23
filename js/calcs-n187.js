/* Calculators for batch N-187 (23 Dec 2026): aavcheck, takcheck, aosdcalc, ssccalc, igancalc.
   Sources as named on each page: EULAR AAV 2022; EULAR LVV 2018; EULAR/PReS Still's 2024 + Yamaguchi;
   2013 ACR/EULAR SSc classification + EULAR 2023; KDIGO 2025 IgAN. */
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

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    aavcheck(el, U) {
      build(el, U, "ANCA-associated vasculitis helper", [["cr", "Creatinine (µmol/L)", "e.g. 320"]],
        [["anca", "PR3 or MPO ANCA positive"], ["haem", "Haematuria/proteinuria (active GN)"], ["dah", "Alveolar haemorrhage / haemoptysis"], ["ent", "ENT disease (crusting, epistaxis, saddle nose)"], ["nerve", "Mononeuritis multiplex"], ["eye", "Orbital mass / scleritis"], ["relapse", "Relapsing disease"], ["infect", "Infection or endocarditis not yet excluded"]],
        (v, g) => {
          const c = v("cr"), L = [];
          if (!isNaN(c) && (c < 20 || c > 2500)) return null;
          if (g("infect")) L.push("Exclude infection/endocarditis (blood cultures, echo) — ANCA can be positive in infection.");
          const severe = g("dah") || g("nerve") || g("eye") || (g("haem") && !isNaN(c) && c > 150) || (!isNaN(c) && c > 300);
          if (!g("anca") && !g("haem") && !g("dah") && !g("ent") && !g("nerve") && !g("eye") && isNaN(c)) return ["Tick features or enter creatinine."];
          L.push(severe ? "<b>Organ/life-threatening AAV</b>: IV methylprednisolone → reduced-dose oral taper + rituximab or cyclophosphamide; avacopan may be considered." : "Non-severe AAV: glucocorticoids + rituximab (alternatives methotrexate/mycophenolate) — specialist.");
          if (g("relapse")) L.push("Relapsing disease: rituximab preferred for re-induction.");
          if (!isNaN(c) && c > 300 && g("haem")) L.push("Creatinine &gt; 300 µmol/L from active GN: <b>consider plasma exchange</b>.");
          if (g("dah")) L.push("Alveolar haemorrhage: ICU support; plasma exchange not routine; check anti-GBM.");
          if (g("haem")) L.push("Kidney biopsy if feasible; check anti-GBM.");
          L.push("Co-trimoxazole PJP prophylaxis; maintenance rituximab (or azathioprine) 24–48 months.");
          return L;
        });
    },

    takcheck(el, U) {
      build(el, U, "Takayasu arteritis helper", [["age", "Age at onset (years)", "e.g. 24"], ["sbpR", "Right arm systolic BP", "e.g. 150"], ["sbpL", "Left arm systolic BP", "e.g. 120"]],
        [["female", "Female"], ["claud", "Limb claudication"], ["pulse", "Absent/weak pulse"], ["bruit", "Bruit (subclavian, carotid, abdominal)"], ["img", "Imaging shows aortic/branch stenosis or wall thickening"], ["sys", "Fever, weight loss, raised CRP"], ["active", "Disease active now"], ["refrac", "Relapsing despite steroid-sparing agent"]],
        (v, g) => {
          const a = v("age"), r = v("sbpR"), l = v("sbpL"), L = [];
          if ((!isNaN(a) && (a < 2 || a > 100)) || (!isNaN(r) && (r < 40 || r > 300)) || (!isNaN(l) && (l < 40 || l > 300))) return null;
          let s = 0;
          if (!isNaN(r) && !isNaN(l)) { const d = Math.abs(r - l); L.push(`Arm systolic difference ${d} mmHg${d >= 10 ? " — <b>significant</b>" : ""}.`); if (d >= 10) s++; L.push(`Use the higher arm (${Math.max(r, l)} mmHg) for BP decisions.`); }
          s += ["claud", "pulse", "bruit"].filter(g).length;
          if (!isNaN(a) && a > 60) L.push("Onset &gt; 60: consider GCA or atherosclerosis instead.");
          if (g("img")) L.push("Imaging confirms large-vessel vasculitis pattern (exclude TB, syphilis, IgG4).");
          else if (s >= 1 || g("sys")) L.push("<b>Suspect Takayasu</b>: MRA/CTA of aorta and branches ± PET; ESR/CRP; TB screen.");
          if (g("active") && g("img")) L.push("Active disease: prednisolone 40–60 mg/day + methotrexate/azathioprine/mycophenolate.");
          if (g("refrac")) L.push("Refractory/relapsing: TNF inhibitor or tocilizumab.");
          if (!L.length) L.push("Enter BPs or tick features.");
          return L;
        });
    },

    aosdcalc(el, U) {
      build(el, U, "Yamaguchi criteria (Still's disease)", [["ferr", "Ferritin (µg/L)", "e.g. 8000"], ["plt", "Platelets (×10⁹/L)", "e.g. 250"]],
        [["fever", "MAJOR: Fever ≥ 39 °C ≥ 1 week"], ["arth", "MAJOR: Arthralgia/arthritis ≥ 2 weeks"], ["rash", "MAJOR: Typical salmon rash"], ["wbc", "MAJOR: WBC ≥ 10 with ≥ 80% neutrophils"], ["throat", "minor: Sore throat"], ["nodes", "minor: Lymphadenopathy/splenomegaly"], ["lft", "minor: Abnormal LFTs"], ["neg", "minor: RF and ANA negative"], ["excl", "Infection, malignancy, other rheumatic disease excluded"], ["mas", "Falling ESR/fibrinogen, rising triglycerides, cytopenias"]],
        (v, g) => {
          const f = v("ferr"), p = v("plt"), L = [];
          if ((!isNaN(f) && (f < 0 || f > 500000)) || (!isNaN(p) && (p < 0 || p > 2000))) return null;
          const maj = ["fever", "arth", "rash", "wbc"].filter(g).length, min = ["throat", "nodes", "lft", "neg"].filter(g).length;
          const met = maj >= 2 && maj + min >= 5;
          L.push(`Major ${maj}, minor ${min}: ${met ? (g("excl") ? "<b>meets Yamaguchi criteria</b>" : "criteria count met — <b>exclusions still required</b>") : "criteria not met (need ≥ 5 with ≥ 2 major)"}.`);
          if (!isNaN(f)) L.push(f >= 1000 ? `Ferritin ${f}: marked hyperferritinaemia supports Still's disease${f >= 10000 ? " — <b>consider MAS</b>" : ""}.` : `Ferritin ${f}: not strongly raised.`);
          if (g("mas") || (!isNaN(p) && p < 150 && !isNaN(f) && f >= 5000)) L.push("<b>Possible macrophage activation syndrome</b>: urgent high-dose steroids, anakinra/ciclosporin, ICU review.");
          if (met && g("excl")) L.push("Treat: glucocorticoids + IL-1 (anakinra/canakinumab) or IL-6 (tocilizumab) inhibitor; methotrexate if chronic arthritis.");
          return L;
        });
    },

    ssccalc(el, U) {
      build(el, U, "SSc 2013 ACR/EULAR classification + screen", [["fvc", "FVC (% predicted) if known", "e.g. 78"], ["dlco", "DLCO (% predicted) if known", "e.g. 55"], ["sbp", "Systolic BP", "e.g. 130"]],
        [["prox", "Skin thickening proximal to MCPs (sufficient)"], ["puffy", "Puffy fingers (2)"], ["sclero", "Sclerodactyly distal to MCPs (4)"], ["ulcer", "Digital tip ulcers (2)"], ["pits", "Fingertip pitting scars (3)"], ["tel", "Telangiectasia (2)"], ["nfc", "Abnormal nailfold capillaries (2)"], ["lung", "PAH and/or ILD (2)"], ["ray", "Raynaud phenomenon (3)"], ["ab", "Anti-centromere / Scl-70 / RNA pol III (3)"], ["rnap", "Anti-RNA polymerase III or early diffuse disease"]],
        (v, g) => {
          const fv = v("fvc"), dl = v("dlco"), bp = v("sbp"), L = [];
          if ((!isNaN(fv) && (fv < 10 || fv > 160)) || (!isNaN(dl) && (dl < 5 || dl > 160)) || (!isNaN(bp) && (bp < 50 || bp > 300))) return null;
          const skin = g("sclero") ? 4 : g("puffy") ? 2 : 0, tip = g("pits") ? 3 : g("ulcer") ? 2 : 0;
          const s = skin + tip + (g("tel") ? 2 : 0) + (g("nfc") ? 2 : 0) + (g("lung") ? 2 : 0) + (g("ray") ? 3 : 0) + (g("ab") ? 3 : 0);
          L.push(g("prox") ? "Proximal skin thickening: <b>classifies as SSc</b>." : `Score ${s}: ${s >= 9 ? "<b>classifies as SSc</b>" : "below 9 — not classified (consider very early SSc if Raynaud + ANA)"}.`);
          if (!isNaN(fv)) L.push(fv < 80 ? `FVC ${fv}%: restrictive — HRCT, ILD treatment (mycophenolate, nintedanib, rituximab, tocilizumab).` : `FVC ${fv}%: repeat PFTs 6–12-monthly.`);
          if (!isNaN(dl)) L.push(dl < 60 && (isNaN(fv) || fv / dl > 1.6) ? `DLCO ${dl}% (disproportionate): <b>screen for PAH</b> — echo, NT-proBNP, RHC.` : `DLCO ${dl}%: monitor.`);
          if (g("rnap")) L.push("High renal crisis risk: home BP monitoring; avoid prednisolone &gt; 15 mg.");
          if (!isNaN(bp) && bp >= 150 && g("rnap")) L.push("<b>New hypertension — possible renal crisis: ACE inhibitor, check creatinine, admit.</b>");
          return L;
        });
    },

    igancalc(el, U) {
      build(el, U, "IgA nephropathy target check (KDIGO 2025)", [["upcr", "Proteinuria (g/day or uPCR g/g)", "e.g. 0.9"], ["egfr", "eGFR (mL/min/1.73m²)", "e.g. 60"], ["sbp", "Systolic BP", "e.g. 134"]],
        [["rasi", "On maximally tolerated ACEi/ARB ≥ 3 months"], ["sglt", "On SGLT2 inhibitor"], ["spars", "On sparsentan"], ["rapid", "Rapid eGFR decline / crescents"], ["preg", "Planning pregnancy"]],
        (v, g) => {
          const p = v("upcr"), e = v("egfr"), b = v("sbp"), L = [];
          if ((!isNaN(p) && (p < 0 || p > 30)) || (!isNaN(e) && (e < 2 || e > 200)) || (!isNaN(b) && (b < 60 || b > 260))) return null;
          if (g("rapid")) L.push("<b>Rapidly progressive / crescentic IgAN: treat as RPGN (steroids + cyclophosphamide), urgent nephrology.</b>");
          if (g("spars") && g("rasi")) L.push("<b>Sparsentan should replace, not be combined with, ACEi/ARB.</b>");
          if (!isNaN(p)) {
            L.push(p < 0.3 ? `Proteinuria ${p}: at ideal target (&lt; 0.3).` : p < 0.5 ? `Proteinuria ${p}: at target (&lt; 0.5), ideally &lt; 0.3.` : `Proteinuria ${p}: <b>above target</b> (&lt; 0.5 g/day).`);
            if (p >= 0.5) {
              if (!g("rasi") && !g("spars")) L.push("Start/up-titrate ACEi or ARB to maximum tolerated dose.");
              if (!g("sglt") && (isNaN(e) || e >= 20)) L.push("Add SGLT2 inhibitor (dapagliflozin/empagliflozin).");
              if (g("rasi") || g("spars")) L.push("At risk of progression: targeted-release budesonide (9 months) and/or switch to sparsentan — specialist.");
            }
          }
          if (!isNaN(b)) L.push(b >= 120 ? `SBP ${b}: tighten BP control (aim &lt; 120 if tolerated).` : `SBP ${b}: controlled.`);
          if (!isNaN(e) && e < 30) L.push(`eGFR ${e}: CKD stage 4+ — plan for kidney replacement therapy.`);
          if (g("preg")) L.push("Stop ACEi/ARB/SGLT2i/sparsentan before conception; preconception counselling.");
          if (!L.length) L.push("Enter values.");
          return L;
        });
    }
  });
})();
