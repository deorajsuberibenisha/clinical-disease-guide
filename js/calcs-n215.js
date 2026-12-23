/* Calculators for batch N-215 (23 Dec 2026): iapcalc, poilcalc, mrccalc, padiscalc, mdrgncalc.
   Sources as named on each page: WSACS 2013; POI reviews; ICUAW reviews; SCCM PADIS 2018/2025; IDSA AMR guidance 2024/2026. */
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

    iapcalc(el, U) {
      build(el, U, "Intra-abdominal pressure grading", [["iap", "Intra-abdominal (bladder) pressure (mmHg)", "e.g. 22"], ["map", "Mean arterial pressure (mmHg)", "e.g. 65"]],
        [["organ", "New organ dysfunction (oliguria, rising airway pressure, hypotension)"], ["child", "Child"], ["medfail", "Medical measures already tried"]],
        (v, g) => {
          const p = v("iap"), m = v("map"), L = [];
          if ((!isNaN(p) && (p < 0 || p > 80)) || (!isNaN(m) && (m < 10 || m > 200))) return null;
          if (isNaN(p)) return ["Enter bladder pressure (≤ 25 mL saline, supine, end-expiration, zero at mid-axillary line)."];
          const thr = g("child") ? 10 : 12;
          if (p < thr) L.push("Normal IAP — continue monitoring if at risk.");
          else if (g("child")) L.push("Paediatric IAH (&gt; 10 mmHg).");
          else L.push(`IAH grade ${p <= 15 ? "I" : p <= 20 ? "II" : p <= 25 ? "III" : "IV"}.`);
          if (!isNaN(m)) L.push(`Abdominal perfusion pressure = ${(m - p).toFixed(0)} mmHg.`);
          const acs = (g("child") ? p > 10 : p > 20) && g("organ");
          if (acs) L.push(g("medfail") ? "<b>Abdominal compartment syndrome refractory to medical therapy: decompressive laparotomy.</b>" : "<b>Abdominal compartment syndrome: immediate medical bundle — sedation/analgesia ± brief paralysis, NG/rectal decompression, drain collections, stop fluids/diurese; surgical review.</b>");
          else if (p >= thr) L.push("Medical measures: improve wall compliance, evacuate gut contents, drain collections, avoid positive fluid balance; repeat IAP 4–6-hourly.");
          return L;
        });
    },

    poilcalc(el, U) {
      build(el, U, "Postoperative ileus check", [["pod", "Postoperative day", "e.g. 5"], ["k", "Potassium (mmol/L)", "e.g. 3.2"], ["mg", "Magnesium (mmol/L)", "e.g. 0.6"]],
        [["vomit", "Vomiting"], ["flatus", "Passing flatus/stool"], ["oral", "Tolerating oral diet"], ["fever", "Fever / tachycardia / rising CRP"], ["colic", "Colicky pain, high-pitched bowel sounds"], ["opioid", "Regular opioids"], ["anast", "Bowel anastomosis"]],
        (v, g) => {
          const d = v("pod"), k = v("k"), mg = v("mg"), L = [];
          if ((!isNaN(d) && (d < 0 || d > 90)) || (!isNaN(k) && (k < 1 || k > 9)) || (!isNaN(mg) && (mg < 0.1 || mg > 4))) return null;
          if (g("flatus") && g("oral")) { L.push("Bowel function returned."); return L; }
          if (g("fever") || (g("anast") && !isNaN(d) && d >= 4 && g("fever"))) L.push("<b>Sepsis features: CT abdomen for anastomotic leak/abscess.</b>");
          if (g("colic")) L.push("<b>Colic/obstructive picture: exclude mechanical obstruction (CT).</b>");
          if (!isNaN(d)) L.push(d > 4 ? "<b>Prolonged ileus (&gt; day 4): look for cause; consider PN if poor intake &gt; 7 days.</b>" : "Within expected recovery window.");
          if (!isNaN(k) && k < 3.5) L.push("Hypokalaemia: replace K (target ≥ 4).");
          if (!isNaN(mg) && mg < 0.7) L.push("Hypomagnesaemia: replace Mg.");
          if (g("vomit")) L.push("Vomiting: NG decompression, IV fluids.");
          if (g("opioid")) L.push("Reduce opioids: multimodal analgesia (paracetamol, NSAID if safe, lidocaine).");
          L.push("Mobilise, chewing gum, early sips/diet as tolerated.");
          return L;
        });
    },

    mrccalc(el, U) {
      build(el, U, "MRC sum score (12 muscle groups, 0–60)", [["sa", "Shoulder abduction (both sides total, 0–10)", "e.g. 8"], ["ef", "Elbow flexion (both, 0–10)", "e.g. 8"], ["we", "Wrist extension (both, 0–10)", "e.g. 7"], ["hf", "Hip flexion (both, 0–10)", "e.g. 6"], ["ke", "Knee extension (both, 0–10)", "e.g. 7"], ["ad", "Ankle dorsiflexion (both, 0–10)", "e.g. 8"]],
        [["asym", "Asymmetrical weakness"], ["face", "Facial/bulbar weakness or ophthalmoplegia"], ["areflex", "Areflexia with sensory loss"], ["coop", "Patient awake and cooperative"]],
        (v, g) => {
          const ks = ["sa", "ef", "we", "hf", "ke", "ad"], vals = ks.map(k => v(k)), L = [];
          if (vals.some(x => !isNaN(x) && (x < 0 || x > 10))) return null;
          if (vals.some(x => isNaN(x))) return ["Enter all six paired scores (each 0–10)."];
          if (!g("coop")) L.push("Score valid only in an awake, cooperative patient.");
          const s = vals.reduce((a, b) => a + b, 0);
          L.push(`MRC sum score <b>${s}</b>/60: ${s < 36 ? "<b>severe ICU-acquired weakness</b>" : s < 48 ? "<b>ICU-acquired weakness</b>" : "no ICUAW"}.`);
          if (g("asym") || g("face")) L.push("<b>Atypical (asymmetry/cranial involvement): exclude stroke, cord lesion, GBS, myasthenia, botulism — imaging/NCS.</b>");
          else if (g("areflex") && s < 48) L.push("Areflexia + sensory loss suggests polyneuropathy (CIP) — NCS/EMG if recovery slow.");
          if (s < 48) L.push("Plan: early mobilisation, physiotherapy, glycaemic control, minimise sedation/steroids/paralysis; PICS follow-up.");
          return L;
        });
    },

    padiscalc(el, U) {
      build(el, U, "ICU sedation/analgesia check (PADIS)", [["rass", "RASS (−5 to +4)", "e.g. 2"], ["cpot", "CPOT (0–8)", "e.g. 4"], ["hr", "Heart rate (/min)", "e.g. 55"]],
        [["camicu", "CAM-ICU positive"], ["deep", "Indication for deep sedation (raised ICP, severe ARDS + paralysis, status)"], ["benzo", "On benzodiazepine infusion"], ["etoh", "Alcohol withdrawal"], ["hypo", "Hypotension"], ["prop", "Propofol &gt; 4 mg/kg/h or &gt; 48 h with acidosis/high CK"]],
        (v, g) => {
          const r = v("rass"), c = v("cpot"), h = v("hr"), L = [];
          if ((!isNaN(r) && (r < -5 || r > 4 || r % 1)) || (!isNaN(c) && (c < 0 || c > 8)) || (!isNaN(h) && (h < 20 || h > 250))) return null;
          if (!isNaN(c) && c > 2) L.push("<b>CPOT &gt; 2: significant pain — treat analgesia first (opioid + adjuncts).</b>");
          if (!isNaN(r)) {
            if (g("deep")) L.push("Deep sedation indicated: target per indication (RASS −4 to −5).");
            else if (r > 0) L.push("RASS above target (−2 to 0): exclude pain, hypoxia, retention, withdrawal; titrate sedation" + (g("camicu") ? "; delirium present." : "."));
            else if (r < -2) L.push("<b>Oversedated (RASS &lt; −2): reduce/stop sedation — daily spontaneous awakening trial.</b>");
            else L.push("On light-sedation target (RASS −2 to 0).");
          }
          if (g("camicu")) L.push("Delirium: non-drug bundle (reorient, sleep, mobilise, family, glasses/hearing aids); no routine antipsychotics; short-term haloperidol only for dangerous agitation; melatonin for sleep.");
          if (g("benzo") && !g("etoh")) L.push("Switch benzodiazepine to propofol or dexmedetomidine.");
          if (g("prop")) L.push("<b>Risk of propofol infusion syndrome: check lactate, CK, triglycerides, ECG; reduce/stop.</b>");
          if ((!isNaN(h) && h < 50) || g("hypo")) L.push("Bradycardia/hypotension: caution with dexmedetomidine — reduce dose.");
          if (!L.length) L.push("Enter RASS/CPOT or tick findings.");
          return L;
        });
    },

    mdrgncalc(el, U) {
      build(el, U, "Resistant Gram-negative: directed therapy options", [],
        [["esbl", "ESBL-producing Enterobacterales"], ["cystitis", "Uncomplicated cystitis only"], ["kpc", "CRE — KPC"], ["oxa", "CRE — OXA-48-like"], ["ndm", "CRE — NDM/metallo-β-lactamase"], ["dtrpa", "DTR Pseudomonas aeruginosa"], ["crab", "Carbapenem-resistant Acinetobacter"], ["steno", "Stenotrophomonas maltophilia"], ["limited", "Newer agents unavailable"], ["colon", "Colonisation only (no infection signs)"]],
        (v, g) => {
          const L = [];
          if (g("colon")) { L.push("<b>Colonisation: do not treat; contact precautions.</b>"); return L; }
          if (g("esbl")) L.push(g("cystitis") ? "ESBL cystitis: nitrofurantoin, co-trimoxazole, ciprofloxacin, fosfomycin or single-dose aminoglycoside (per susceptibility)." : "ESBL serious infection: carbapenem (meropenem/ertapenem); avoid piperacillin-tazobactam; oral step-down when stable and susceptible.");
          if (g("kpc")) L.push("KPC: ceftazidime-avibactam, meropenem-vaborbactam or imipenem-relebactam.");
          if (g("oxa")) L.push("OXA-48: ceftazidime-avibactam (cefiderocol alternative).");
          if (g("ndm")) L.push("NDM: ceftazidime-avibactam + aztreonam, or cefiderocol.");
          if (g("dtrpa")) L.push("DTR-PA: ceftolozane-tazobactam, ceftazidime-avibactam, imipenem-relebactam or cefiderocol.");
          if (g("crab")) L.push("CRAB: high-dose ampicillin-sulbactam-based combination or sulbactam-durlobactam; polymyxin/tigecycline alternatives.");
          if (g("steno")) L.push("S. maltophilia: co-trimoxazole-based (± minocycline/levofloxacin/cefiderocol).");
          if (g("limited") && (g("kpc") || g("oxa") || g("ndm") || g("crab") || g("dtrpa"))) L.push("<b>Newer agents unavailable: ID-guided colistin/polymyxin B combination (loading dose, renal monitoring), high-dose extended-infusion meropenem if MIC allows, aminoglycoside or fosfomycin.</b>");
          if (!L.length) L.push("Tick the organism/mechanism (directed therapy, not empirical).");
          L.push("Source control, de-escalation, shortest effective course; check current IDSA guidance and local antibiogram.");
          return L;
        });
    }
  });
})();
