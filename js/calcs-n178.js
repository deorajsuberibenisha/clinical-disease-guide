/* Calculators for batch N-178 (23 Dec 2026): amlcheck, allcheck, cllcalc, cmlcheck, hlcheck.
   Sources as named on each page: ELN 2022 AML risk; NCI ALL risk (age 1-<10, WBC <50); iwCLL 2018 + Binet;
   ELN 2020 CML milestones; ESMO Hodgkin (Ann Arbor/risk groups). */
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

    amlcheck(el, U) {
      build(el, U, "AML risk and first actions (ELN 2022)", [["wbc", "WBC (×10⁹/L)", "e.g. 60"], ["fib", "Fibrinogen (g/L)", "e.g. 1.2"]],
        [["apl", "Abnormal promyelocytes / t(15;17) PML::RARA"], ["cbf", "t(8;21) or inv(16)/t(16;16)"], ["npm1", "NPM1 mutated"], ["cebpa", "In-frame bZIP CEBPA mutation"], ["flt3", "FLT3-ITD"], ["adv", "Adverse: complex/monosomal karyotype, -5/-7, KMT2A-r, t(6;9), inv(3), TP53, MDS-related mutations"], ["fit", "Fit for intensive chemotherapy"], ["fever", "Fever / suspected infection"]],
        (v, g) => {
          const w = v("wbc"), f = v("fib"), L = [];
          if ((!isNaN(w) && (w < 0 || w > 1000)) || (!isNaN(f) && (f < 0 || f > 15))) return null;
          if (g("apl")) L.push("<b>APL: start ATRA immediately</b> (do not wait for genetics), platelets &gt; 30–50, cryoprecipitate to fibrinogen &gt; 1.5; arsenic-based therapy; watch for differentiation syndrome.");
          if (g("fever")) L.push("<b>Neutropenic fever: broad-spectrum antibiotics within 1 hour.</b>");
          if (!isNaN(w) && w > 100) L.push(`WBC ${w}: <b>hyperleukocytosis</b> — hydration, hydroxycarbamide, consider leukapheresis; avoid unnecessary red cell transfusion; TLS prophylaxis.`);
          if (!isNaN(f) && f < 1.5) L.push(`Fibrinogen ${f}: DIC — cryoprecipitate/fibrinogen replacement.`);
          if (!g("apl")) {
            let risk = "";
            if (g("adv") && !(g("npm1") || g("cebpa") || g("cbf"))) risk = "adverse";
            else if (g("adv") && g("npm1") && !g("cebpa") && !g("cbf")) risk = "adverse (NPM1 with adverse cytogenetics)";
            else if (g("flt3")) risk = "intermediate (FLT3-ITD regardless of NPM1)";
            else if (g("cbf") || g("npm1") || g("cebpa")) risk = "favourable";
            if (risk) L.push(`ELN 2022 genetic risk: <b>${risk}</b>.`);
            if (g("fit")) L.push(`Fit: intensive induction (7+3${g("flt3") ? " + FLT3 inhibitor" : ""}); ${risk.startsWith("adverse") || risk.startsWith("intermediate") ? "consider allogeneic transplant in first remission" : risk === "favourable" ? "high-dose cytarabine consolidation" : "consolidation by risk"}.`);
            else if (risk || g("adv")) L.push("Not fit for intensive therapy: venetoclax + azacitidine or low-intensity therapy; supportive/palliative care as appropriate.");
          }
          if (!L.length) L.push("Tick genetics/features or enter values.");
          return L;
        });
    },

    allcheck(el, U) {
      build(el, U, "ALL risk tool (NCI criteria)", [["age", "Age (years)", "e.g. 4"], ["wbc", "WBC at diagnosis (×10⁹/L)", "e.g. 20"]],
        [["tcell", "T-cell ALL"], ["ph", "Philadelphia (BCR::ABL1) positive"], ["kmt2a", "KMT2A rearranged"], ["fav", "High hyperdiploidy or ETV6::RUNX1"], ["cns", "CNS disease"], ["mrd", "MRD positive after induction"], ["med", "Mediastinal mass"]],
        (v, g) => {
          const a = v("age"), w = v("wbc"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 100)) || (!isNaN(w) && (w < 0 || w > 1500))) return null;
          if (g("med")) L.push("<b>Mediastinal mass: avoid sedation/general anaesthesia</b> until airway assessed; risk of airway/SVC compromise.");
          if (!isNaN(a) && !isNaN(w)) {
            if (a < 1) L.push("Infant ALL (&lt; 1 year): very high risk, often KMT2A-rearranged.");
            else if (a >= 18) L.push("Adult ALL: higher risk than children; AYA patients benefit from paediatric-style protocols.");
            else L.push(a < 10 && w < 50 && !g("tcell") ? "<b>NCI standard risk</b> (age 1–&lt;10, WBC &lt; 50)." : "<b>NCI high risk</b>" + (g("tcell") ? " (T-ALL treated intensively regardless)." : " (age ≥ 10 or WBC ≥ 50)."));
          }
          if (g("fav")) L.push("Favourable genetics (hyperdiploidy/ETV6::RUNX1).");
          if (g("ph")) L.push("<b>Ph+ ALL: add TKI</b> (imatinib/dasatinib) to chemotherapy.");
          if (g("kmt2a")) L.push("KMT2A rearranged: high risk.");
          if (g("cns")) L.push("CNS disease: intensified CNS-directed therapy.");
          if (g("mrd")) L.push("<b>MRD positive after induction</b>: strongest adverse factor — treatment intensification (blinatumomab/transplant per protocol).");
          if (!isNaN(w) && w > 100) L.push("Hyperleukocytosis: hydration, rasburicase/allopurinol, TLS monitoring.");
          if (!L.length) L.push("Enter age and WBC.");
          return L;
        });
    },

    cllcalc(el, U) {
      build(el, U, "CLL staging and treatment indication", [["bcell", "Clonal B cells (×10⁹/L)", "e.g. 12"], ["hb", "Haemoglobin (g/L)", "e.g. 125"], ["plt", "Platelets (×10⁹/L)", "e.g. 160"], ["areas", "Number of enlarged lymphoid areas (0–5)", "e.g. 2"]],
        [["bsym", "B symptoms / severe fatigue"], ["bulk", "Massive/progressive nodes (≥ 10 cm) or spleen (≥ 6 cm below margin)"], ["ldt", "Lymphocyte doubling &lt; 6 months"], ["aic", "Autoimmune cytopenia poorly responsive to steroids"], ["tp53", "TP53 mutation / del(17p)"]],
        (v, g) => {
          const b = v("bcell"), hb = v("hb"), p = v("plt"), ar = v("areas"), L = [];
          if ((!isNaN(b) && (b < 0 || b > 1000)) || (!isNaN(hb) && (hb < 20 || hb > 220)) || (!isNaN(p) && (p < 0 || p > 2000)) || (!isNaN(ar) && (ar < 0 || ar > 5))) return null;
          if (!isNaN(b)) L.push(b >= 5 ? `Clonal B cells ${b}: meets CLL threshold (≥ 5 × 10⁹/L).` : `Clonal B cells ${b}: &lt; 5 — monoclonal B-cell lymphocytosis (or SLL if nodes/spleen); progresses ~1–2%/year.`);
          let stage = "";
          if ((!isNaN(hb) && hb < 100) || (!isNaN(p) && p < 100)) stage = "C";
          else if (!isNaN(ar)) stage = ar >= 3 ? "B" : "A";
          if (stage) L.push(`<b>Binet stage ${stage}</b>.`);
          const ind = ["bsym", "bulk", "ldt", "aic"].filter(g).length || stage === "C";
          L.push(ind ? "<b>iwCLL treatment indication present</b>: check TP53/IGHV, then BTK inhibitor or venetoclax-based therapy." : "No iwCLL treatment indication: <b>watch and wait</b> (FBC every 3–12 months).");
          if (g("tp53") && ind) L.push("TP53-aberrant: avoid chemoimmunotherapy — BTK inhibitor or venetoclax.");
          if (g("aic")) L.push("Autoimmune cytopenia: steroids first-line; CLL therapy if refractory.");
          return L;
        });
    },

    cmlcheck(el, U) {
      build(el, U, "CML molecular milestone tool (ELN 2020)", [["mo", "Months on TKI", "e.g. 6"], ["bcr", "BCR::ABL1 %IS", "e.g. 0.8"]],
        [["adh", "Missed doses / adherence concern"], ["inter", "Interacting drugs (CYP3A4 inhibitors/inducers, PPIs with some TKIs)"], ["tfr", "Considering treatment-free remission (stopped or planning to stop)"]],
        (v, g) => {
          const m = v("mo"), b = v("bcr"), L = [];
          if ((!isNaN(m) && (m < 0 || m > 600)) || (!isNaN(b) && (b < 0 || b > 200))) return null;
          if (isNaN(m) || isNaN(b)) return ["Enter months on TKI and BCR::ABL1 %IS."];
          if (g("tfr")) L.push(b > 0.1 ? "<b>Loss of MMR (&gt; 0.1%) after stopping: restart TKI promptly.</b>" : "TFR: continue monthly PCR for the first 6 months, then every 6–8 weeks, then 3-monthly.");
          else {
            let res;
            if (m >= 3 && m < 6) res = b > 10 ? "failure (if confirmed)" : b > 1 ? "warning" : "optimal";
            else if (m >= 6 && m < 12) res = b > 10 ? "failure" : b > 1 ? "warning" : "optimal";
            else if (m >= 12) res = b > 1 ? "failure" : b > 0.1 ? "warning" : "optimal (MMR)";
            else res = b > 10 ? "early — repeat at 3 months" : "early — on track";
            L.push(`At ${m} months, BCR::ABL1 ${b}%: <b>${res}</b>.`);
            if (/failure/.test(res)) L.push("Failure: check adherence and interactions, ABL1 kinase domain mutation analysis, switch TKI; consider transplant evaluation.");
            if (/warning/.test(res)) L.push("Warning: repeat PCR, review adherence; consider change if persists.");
            if (b <= 0.01 && m >= 60) L.push("MR4 or deeper after ≥ 5 years: may be a candidate for treatment-free remission (specialist).");
          }
          if (g("adh")) L.push("Adherence is the commonest cause of suboptimal response — counselling, reminders.");
          if (g("inter")) L.push("Review interactions (e.g. clarithromycin, azoles raise levels; rifampicin lowers).");
          return L;
        });
    },

    hlcheck(el, U) {
      build(el, U, "Hodgkin lymphoma staging tool", [["esr", "ESR (mm/h)", "e.g. 40"], ["sites", "Number of nodal areas involved", "e.g. 2"]],
        [["both", "Nodes on both sides of the diaphragm"], ["spleen", "Spleen involved (with nodes both sides)"], ["extra", "Extranodal organ disease (lung, liver, bone marrow) — stage IV"], ["bsym", "B symptoms (fever, night sweats, &gt; 10% weight loss)"], ["bulk", "Bulky mass (≥ 10 cm or mediastinal ≥ 1/3)"], ["e", "Localised extranodal extension (E lesion)"]],
        (v, g) => {
          const e = v("esr"), s = v("sites"), L = [];
          if ((!isNaN(e) && (e < 0 || e > 150)) || (!isNaN(s) && (s < 0 || s > 20))) return null;
          let st = 0;
          if (g("extra")) st = 4; else if (g("both") || g("spleen")) st = 3; else if (!isNaN(s)) st = s >= 2 ? 2 : s === 1 ? 1 : 0;
          if (!st) return ["Enter number of nodal areas or tick features."];
          L.push(`<b>Ann Arbor stage ${["", "I", "II", "III", "IV"][st]}${g("bsym") ? "B" : "A"}${g("e") && st < 4 ? "E" : ""}</b>${g("bulk") ? " with bulk" : ""}.`);
          const esrHigh = !isNaN(e) && (g("bsym") ? e >= 30 : e >= 50);
          const rf = [g("bulk") ? "bulky mediastinum" : "", esrHigh ? "raised ESR" : "", !isNaN(s) && s >= 3 ? "≥ 3 nodal areas" : "", g("e") ? "E lesion" : ""].filter(Boolean);
          let grp;
          if (st >= 3 || (st === 2 && g("bsym") && g("bulk"))) grp = "advanced";
          else grp = rf.length ? "intermediate (unfavourable early)" : "limited (favourable early)";
          L.push(`Risk group: <b>${grp}</b>${rf.length && grp !== "advanced" ? ` (risk factors: ${rf.join(", ")})` : ""}.`);
          L.push(grp.startsWith("limited") ? "ABVD × 2–3 + involved-site RT (or PET-adapted)." : grp.startsWith("intermediate") ? "ABVD × 4 + RT (or BEACOPP-based), PET-adapted." : "PET-adapted ABVD/AVD, escalated BEACOPP or brentuximab-AVD.");
          L.push("Before chemotherapy: fertility counselling, echo, lung function.");
          return L;
        });
    }
  });
})();
