/* Calculators for batch N-188 (23 Dec 2026): pancheck, cryocheck, igg4check, mctdcalc, lncalc.
   Sources as named on each page: ACR/VF 2021 PAN; HCV cryoglobulinaemic vasculitis reviews;
   ACR/EULAR 2019 IgG4-RD; Alarcon-Segovia MCTD criteria; KDIGO 2024 lupus nephritis. */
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

    pancheck(el, U) {
      build(el, U, "Polyarteritis nodosa helper", [["age", "Age (years)", "e.g. 52"]],
        [["mono", "Mononeuritis multiplex / neuropathy"], ["skin", "Livedo, nodules, ulcers or digital ischaemia"], ["abd", "Abdominal pain / GI bleeding"], ["htn", "New hypertension / renal infarcts"], ["testis", "Testicular pain"], ["angio", "Microaneurysms on angiography or biopsy positive"], ["anca", "ANCA positive or active glomerulonephritis"], ["hbv", "HBsAg positive"], ["severe", "Severe organ involvement (nerve, GI, renal, cardiac)"]],
        (v, g) => {
          const a = v("age"), L = [];
          if (!isNaN(a) && (a < 0 || a > 110)) return null;
          const n = ["mono", "skin", "abd", "htn", "testis"].filter(g).length;
          if (g("anca")) L.push("ANCA positive or GN: consider ANCA-associated vasculitis instead of PAN.");
          if (n === 0 && !g("angio")) return L.concat(["Tick features."]);
          L.push(g("angio") ? "<b>PAN supported</b> (angiography/biopsy)." : `${n} suggestive feature(s): angiography (CT/catheter) and biopsy of affected tissue.`);
          if (g("hbv")) L.push("<b>HBV-associated PAN</b>: antiviral (entecavir/tenofovir) + short glucocorticoid ± plasma exchange; avoid prolonged immunosuppression.");
          else if (g("severe")) L.push("Severe idiopathic PAN: IV methylprednisolone → prednisolone + cyclophosphamide; switch to azathioprine/methotrexate after remission.");
          else L.push("Non-severe idiopathic PAN: glucocorticoids ± azathioprine/methotrexate.");
          if (!isNaN(a) && a < 30) L.push("Young onset: test ADA2 activity (DADA2 — TNF inhibitor).");
          return L;
        });
    },

    cryocheck(el, U) {
      build(el, U, "Cryoglobulinaemic vasculitis helper", [["c4", "C4 (g/L)", "e.g. 0.05"], ["cr", "Creatinine (µmol/L)", "e.g. 110"]],
        [["cryo", "Cryoglobulins detected"], ["purp", "Palpable purpura"], ["gn", "Glomerulonephritis (haematuria/proteinuria)"], ["neuro", "Neuropathy"], ["ulcer", "Skin ulcers / digital ischaemia"], ["life", "GI/CNS/pulmonary vasculitis or hyperviscosity"], ["hcv", "HCV RNA positive"], ["mono", "Type I (monoclonal) / lymphoproliferative disease"]],
        (v, g) => {
          const c = v("c4"), cr = v("cr"), L = [];
          if ((!isNaN(c) && (c < 0 || c > 2)) || (!isNaN(cr) && (cr < 20 || cr > 2500))) return null;
          if (!isNaN(c)) L.push(c < 0.1 ? `C4 ${c} g/L: low — typical of mixed cryoglobulinaemia.` : `C4 ${c} g/L: not low.`);
          if (!g("cryo")) L.push("Cryoglobulins not confirmed: repeat with sample kept at 37 °C.");
          const severe = g("gn") || g("neuro") || g("ulcer") || g("life");
          if (g("life")) L.push("<b>Life-threatening: plasma exchange + rituximab + pulse glucocorticoids.</b>");
          if (g("mono")) L.push("Type I / clonal disease: treat the underlying clone (haematology).");
          else if (g("hcv")) L.push(severe ? "Severe HCV-CryoVas: rituximab ± short glucocorticoids, plus DAAs." : "Non-severe HCV-CryoVas: DAA therapy first.");
          else if (g("cryo") || g("purp")) L.push("Non-HCV: screen Sjögren, SLE, HBV, lymphoma; rituximab for severe disease.");
          if (!isNaN(cr) && cr > 130 && g("gn")) L.push("Renal impairment with GN: kidney biopsy (MPGN); nephrology.");
          if (!L.length) L.push("Enter values or tick features.");
          return L;
        });
    },

    igg4check(el, U) {
      build(el, U, "IgG4-related disease helper", [["igg4", "Serum IgG4 (g/L)", "e.g. 3.2"]],
        [["panc", "Pancreatic enlargement / AIP"], ["bile", "Biliary stricture (IgG4-SC)"], ["gland", "Lacrimal/salivary gland swelling"], ["rpf", "Retroperitoneal fibrosis / periaortitis"], ["kid", "Kidney lesions / TIN"], ["bx", "Biopsy: IgG4+ plasma cells, storiform fibrosis"], ["ca", "Malignancy not yet excluded"], ["organ", "Organ-threatening disease"], ["relapse", "Relapse after steroid taper"]],
        (v, g) => {
          const x = v("igg4"), L = [];
          if (!isNaN(x) && (x < 0 || x > 50)) return null;
          const sites = ["panc", "bile", "gland", "rpf", "kid"].filter(g).length;
          if (!isNaN(x)) L.push(x > 1.35 ? `IgG4 ${x} g/L: raised${x > 2.7 ? " (> 2× ULN)" : ""} — supportive, not diagnostic.` : `IgG4 ${x} g/L: normal (does not exclude).`);
          if (g("ca")) L.push("<b>Exclude malignancy first</b> (CT/MRI, CA 19-9, EUS/tissue biopsy).");
          if (sites >= 2) L.push(`${sites} typical organs involved: multiorgan IgG4-RD likely.`);
          if (g("bx") || (sites >= 1 && !isNaN(x) && x > 2.7)) L.push("Supports IgG4-RD (apply 2019 ACR/EULAR classification for research).");
          if (sites || g("bx")) L.push(g("organ") ? "<b>Treat promptly</b>: prednisolone ~0.6 mg/kg/day 2–4 weeks, taper over 3–6 months." : "Prednisolone ~0.6 mg/kg/day if symptomatic; watchful waiting possible for mild gland disease.");
          if (g("relapse")) L.push("Relapse: re-treat and add rituximab (or azathioprine/mycophenolate).");
          if (!L.length) L.push("Enter IgG4 or tick features.");
          return L;
        });
    },

    mctdcalc(el, U) {
      build(el, U, "MCTD (Alarcón-Segovia criteria) + screening", [["dlco", "DLCO (% predicted) if known", "e.g. 65"]],
        [["rnp", "Anti-U1 RNP high titre"], ["oed", "Hand oedema (puffy hands)"], ["syn", "Synovitis"], ["myo", "Myositis"], ["ray", "Raynaud phenomenon"], ["acro", "Acrosclerosis"], ["dysp", "Exertional breathlessness"]],
        (v, g) => {
          const d = v("dlco"), L = [];
          if (!isNaN(d) && (d < 5 || d > 160)) return null;
          const n = ["oed", "syn", "myo", "ray", "acro"].filter(g).length;
          const met = g("rnp") && n >= 3 && (g("syn") || g("myo"));
          L.push(g("rnp") ? `Anti-RNP + ${n}/5 clinical: ${met ? "<b>meets Alarcón-Segovia criteria</b>" : "criteria not met (need ≥ 3 incl. synovitis or myositis)"}.` : "Anti-U1 RNP required.");
          if (g("dysp") || (!isNaN(d) && d < 70)) L.push("<b>Screen for PAH/ILD</b>: echo, NT-proBNP, HRCT, full PFTs.");
          else L.push("Annual echo and PFTs.");
          if (g("ray")) L.push("Raynaud: warmth, calcium-channel blocker.");
          return L;
        });
    },

    lncalc(el, U) {
      build(el, U, "Lupus nephritis helper (KDIGO 2024)", [["pcr", "uPCR (g/g or g/day)", "e.g. 1.5"], ["egfr", "eGFR (mL/min/1.73m²)", "e.g. 75"], ["base", "Baseline uPCR before treatment", "e.g. 3"], ["mo", "Months on induction", "e.g. 6"]],
        [["c34", "Biopsy class III or IV (± V)"], ["c5", "Pure class V"], ["hcq", "On hydroxychloroquine"], ["rasi", "On ACEi/ARB"], ["preg", "Pregnancy planned / pregnant"]],
        (v, g) => {
          const p = v("pcr"), e = v("egfr"), b = v("base"), m = v("mo"), L = [];
          if ((!isNaN(p) && (p < 0 || p > 30)) || (!isNaN(e) && (e < 2 || e > 200)) || (!isNaN(b) && (b < 0 || b > 30)) || (!isNaN(m) && (m < 0 || m > 120))) return null;
          if (!isNaN(p) && !g("c34") && !g("c5")) L.push(p >= 0.5 ? "uPCR ≥ 0.5: <b>kidney biopsy</b> indicated." : "uPCR &lt; 0.5: continue 3-monthly screening.");
          if (!g("hcq")) L.push("Start hydroxychloroquine (≤ 5 mg/kg/day) unless contraindicated.");
          if (!g("rasi") && !isNaN(p) && p >= 0.5) L.push("Add ACEi/ARB for proteinuria; BP &lt; 130/80.");
          if (g("c34")) L.push(g("preg") ? "Pregnancy: avoid MMF/cyclophosphamide — azathioprine/tacrolimus + HCQ + GC; specialist." : "Induction: pulse methylprednisolone → reduced-dose prednisolone + MMF or IV cyclophosphamide 500 mg q2wk × 6; consider belimumab or voclosporin add-on.");
          if (g("c5")) L.push(!isNaN(p) && p >= 3 ? "Class V nephrotic-range: add immunosuppression." : "Class V: RASi, BP control, HCQ.");
          if (!isNaN(p) && !isNaN(b) && b > 0 && !isNaN(m)) {
            const red = Math.round((1 - p / b) * 100);
            L.push(p < 0.5 ? `Complete response range (uPCR &lt; 0.5) at ${m} months.` : red >= 50 ? `Partial response (${red}% reduction).` : `<b>Inadequate response</b> (${red}% reduction)${m >= 6 ? " — check adherence, consider switch/rebiopsy" : ""}.`);
          }
          if (!isNaN(e) && e < 30) L.push(`eGFR ${e}: adjust doses; avoid voclosporin.`);
          return L;
        });
    }
  });
})();
