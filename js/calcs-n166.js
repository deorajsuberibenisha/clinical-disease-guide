/* Calculators for batch N-166 (22 Dec 2026): samscalc, kbdcheck, drivecheck, flycheck, pwscheck.
   Sources as named on each page: NLA/VA statin intolerance (CK bands recalled); KBD reviews; Austroads AFTD (intervals recalled — local law prevails);
   UK CAA/HCT fit-to-fly; GeneReviews PWS. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    samscalc(el, U) {
      el.innerHTML = `<h4>Statin muscle symptoms — next step</h4>
<div class="row">${num("ck", "CK (U/L)", "e.g. 400")}${num("uln", "CK upper limit (U/L)", "e.g. 200")}${num("tried", "Number of statins tried", "e.g. 1")}</div>
<div class="checks">${chk("sev", "Symptoms intolerable")}${chk("weak", "Objective weakness")}${chk("dark", "Dark urine / AKI")}${chk("int", "Interacting drug (macrolide, azole, protease inhibitor)")}${chk("hypo", "Hypothyroid / low vitamin D untreated")}${chk("persist", "Symptoms persist &gt; 6 weeks after stopping")}${chk("hirisk", "High CV risk (post-MI/stroke, diabetes)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const ck = v("ck"), uln = v("uln"), tr = v("tried"), L = [];
        if ((!isNaN(ck) && (ck < 0 || ck > 500000)) || (!isNaN(uln) && (uln < 20 || uln > 1000)) || (!isNaN(tr) && (tr < 0 || tr > 10))) { out.innerHTML = ul(["Check values."]); return; }
        const x = !isNaN(ck) && !isNaN(uln) ? ck / uln : null;
        if (x !== null) L.push(`CK = <b>${x.toFixed(1)}× ULN</b>.`);
        if (g("dark") || (x !== null && x > 10)) L.push("<b>Possible rhabdomyolysis / severe myopathy</b>: stop statin, check renal function and urine, IV fluids; do not rechallenge at high dose.");
        else if (g("persist") || (g("weak") && x !== null && x > 4)) L.push("Persistent weakness/high CK after stopping: consider immune-mediated necrotising myopathy (anti-HMGCR) — neurology.");
        else if ((x !== null && x > 4) || g("sev")) L.push("Stop statin; recheck symptoms/CK in 2–6 weeks; rechallenge when resolved.");
        else L.push("CK &lt; 4× ULN and tolerable: continue or reduce dose; reassure (nocebo is common).");
        if (g("int")) L.push("Review interacting drug — pause statin or switch to pravastatin/rosuvastatin.");
        if (g("hypo")) L.push("Treat hypothyroidism / vitamin D deficiency first.");
        if (!g("dark") && !(x !== null && x > 10)) {
          const n = isNaN(tr) ? 0 : tr;
          if (n < 2) L.push("Rechallenge: lower dose or a different statin (try ≥ 2 statins before labelling intolerance).");
          else L.push("≥ 2 statins tried: intermittent atorvastatin/rosuvastatin 1–3×/week, plus ezetimibe; consider bempedoic acid/PCSK9i where available (NLA: " + (n >= 2 ? "possible statin intolerance" : "") + ").");
        }
        if (g("hirisk")) L.push("High CV risk: prioritise some statin exposure — any dose lowers risk.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    kbdcheck(el, U) {
      el.innerHTML = `<h4>Kashin–Beck disease screening (endemic area)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 10")}</div>
<div class="checks">${chk("endem", "Lives in high plateau / endemic valley")}${chk("grain", "Relies on home-stored grain (barley)")}${chk("fing", "Enlarged finger joints (interphalangeal)")}${chk("stiff", "Morning stiffness / joint pain")}${chk("short", "Short fingers / short stature")}${chk("flex", "Elbow/knee flexion deformity")}${chk("crp", "Raised CRP/ESR or fever")}${chk("goitre", "Goitre / non-iodised salt")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const age = parseFloat(U.$("[data-k=age]", el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (!isNaN(age) && (age < 0 || age > 100)) { out.innerHTML = ul(["Check values."]); return; }
        const s = ["endem", "grain"].filter(g).length + 2 * ["fing", "short", "flex"].filter(g).length + (g("stiff") ? 1 : 0);
        if (g("crp")) L.push("<b>Inflammation present</b>: consider juvenile idiopathic arthritis or septic/reactive arthritis first.");
        if (s >= 5 && !g("crp")) L.push("<b>KBD likely</b>: hand X-ray (metaphyseal changes), urinary iodine/TSH; report to public health.");
        else if (s >= 3) L.push("Possible KBD: X-ray hands, exclude rickets, JIA, hypothyroidism.");
        else L.push("KBD unlikely on these features.");
        if (g("goitre")) L.push("Check salt iodisation and iodine status — iodine deficiency is a key risk factor.");
        if (s >= 3) L.push("Prevention: iodised salt, selenium supplementation (programme), varied diet, dry grain storage, safe water; physiotherapy for stiffness.");
        if (!isNaN(age) && age > 18) L.push("Adult: management of secondary osteoarthritis and deformity.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    drivecheck(el, U) {
      el.innerHTML = `<h4>Driving fitness — typical advice (check national rules)</h4>
<div class="row">${sel("lic", "Licence", [["p", "Private car / motorcycle"], ["c", "Commercial / heavy / taxi / bus"]])}${num("va", "Best binocular acuity (6/x)", "e.g. 9")}</div>
<div class="checks">${chk("fs", "First unprovoked seizure")}${chk("ep", "Epilepsy with seizure in last 12 months")}${chk("vv", "Simple faint with clear trigger")}${chk("unex", "Unexplained blackout")}${chk("hypo", "Severe hypoglycaemia in last year / unawareness")}${chk("ins", "On insulin or sulfonylurea")}${chk("stroke", "Stroke/TIA in last month")}${chk("mi", "ACS/MI in last 4 weeks")}${chk("dem", "Moderate dementia")}${chk("osa", "Sleepiness from untreated OSA")}${chk("sed", "New sedating drug / alcohol misuse")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const c = U.$("[data-k=lic]", el).value === "c", va = parseFloat(U.$("[data-k=va]", el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (!isNaN(va) && (va < 3 || va > 60)) { out.innerHTML = ul(["Check values."]); return; }
        if (g("fs")) L.push(`First seizure: no driving ~${c ? "5 years off-medication (varies) — specialist" : "6 months"}.`);
        if (g("ep")) L.push(`Epilepsy: ${c ? "commercial usually needs ~10 years seizure-free off medication" : "seizure-free ~12 months before driving"}.`);
        if (g("unex")) L.push("Unexplained blackout: no driving until assessed — treat like seizure.");
        if (g("vv")) L.push("Vasovagal faint with clear trigger unlikely while driving: usually fit.");
        if (g("hypo")) L.push("Severe hypoglycaemia/unawareness: <b>stop driving</b> until stable and awareness restored.");
        else if (g("ins")) L.push(`Insulin/sulfonylurea: test glucose before and every 2 h of driving; carry fast sugar${c ? "; commercial needs formal review" : ""}.`);
        if (g("stroke")) L.push(`Stroke/TIA: no driving ~1 month${c ? " (commercial much longer)" : ""}; longer if residual deficit.`);
        if (g("mi")) L.push(`ACS: no driving ~1–4 weeks depending on treatment${c ? "; commercial ~6 weeks + review" : ""}.`);
        if (g("dem")) L.push("Moderate dementia: usually unfit; family involvement.");
        if (g("osa")) L.push("Sleepy untreated OSA: not until treated (CPAP) and symptoms controlled.");
        if (g("sed")) L.push("Sedating drugs/alcohol: advise no driving while impaired.");
        if (!isNaN(va)) L.push(va <= (c ? 9 : 12) ? `Acuity 6/${va}: meets typical ${c ? "commercial (~6/9)" : "private (~6/12)"} standard (fields also required).` : `Acuity 6/${va}: below typical ${c ? "commercial" : "private"} standard — refer/correct.`);
        if (!L.length) L.push("Tick conditions.");
        L.push("Document advice given; patient informs licensing authority.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    flycheck(el, U) {
      el.innerHTML = `<h4>Fit to fly — quick assessment</h4>
<div class="row">${num("spo2", "Resting SpO₂ on air (%)", "e.g. 95")}${num("hb", "Haemoglobin (g/dL)", "e.g. 11")}${num("wk", "Pregnancy (weeks), 0 if not", "e.g. 0")}${num("days", "Days since event/surgery", "e.g. 14")}</div>
<div class="checks">${chk("lung", "Chronic lung disease")}${chk("walk", "Cannot walk 50 m / one flight without severe breathlessness")}${chk("ptx", "Pneumothorax not resolved")}${chk("ptxok", "Pneumothorax drained, lung re-expanded")}${chk("mi", "Recent MI/ACS")}${chk("surg", "Recent abdominal/chest surgery")}${chk("gas", "Eye surgery with gas bubble")}${chk("multi", "Multiple pregnancy")}${chk("vte", "Previous VTE / cancer / recent surgery")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const s = v("spo2"), hb = v("hb"), wk = v("wk"), d = v("days"), L = [];
        if ((!isNaN(s) && (s < 50 || s > 100)) || (!isNaN(hb) && (hb < 2 || hb > 25)) || (!isNaN(wk) && (wk < 0 || wk > 44)) || (!isNaN(d) && (d < 0 || d > 3650))) { out.innerHTML = ul(["Check values."]); return; }
        if (g("ptx")) L.push("<b>Unresolved pneumothorax: do not fly.</b>");
        if (g("ptxok")) L.push(!isNaN(d) && d >= 14 ? "Pneumothorax resolved ≥ 2 weeks: usually fit." : "Wait ~2 weeks after full re-expansion.");
        if (g("gas")) L.push("<b>Intraocular gas: do not fly</b> until absorbed (ophthalmologist confirms).");
        if (g("mi")) L.push(!isNaN(d) && d >= 10 ? "MI ≥ 10 days and stable: usually fit." : "Recent MI: usually wait ~7–10 days if uncomplicated and stable.");
        if (g("surg")) L.push(!isNaN(d) && d >= 10 ? "Surgery ≥ 10 days: usually fit if recovered." : "Recent major surgery: wait ~10 days (shorter after laparoscopy).");
        if (!isNaN(s)) {
          if (s < 92) L.push(`SpO₂ ${s}%: likely needs <b>in-flight oxygen</b> (2 L/min) — consider HCT; book with airline.`);
          else if (s <= 95 && (g("lung") || g("walk"))) L.push(`SpO₂ ${s}% with lung disease: <b>hypoxic challenge test</b> to decide oxygen.`);
          else if (g("walk")) L.push("Fails walk test: assess further (HCT/specialist).");
          else L.push(`SpO₂ ${s}%: hypoxaemia unlikely to be a problem${g("lung") ? " (normal SpO₂ does not fully exclude in-flight hypoxaemia in lung disease)" : ""}.`);
        } else if (g("walk")) L.push("Fails walk test: assess further (SpO₂/HCT).");
        if (!isNaN(hb) && hb < 8) L.push(`Hb ${hb}: severe anaemia — defer or transfuse/oxygen unless chronic and compensated.`);
        if (!isNaN(wk) && wk > 0) { const lim = g("multi") ? 32 : 36; L.push(wk >= lim ? `Pregnancy ${wk} weeks: beyond usual airline limit (${lim} weeks).` : `Pregnancy ${wk} weeks: usually allowed${wk >= 28 ? " with a doctor's letter" : ""}.`); }
        if (g("vte")) L.push("VTE risk: aisle seat, mobilise, hydrate, compression stockings; LMWH only if very high risk.");
        if (!L.length) L.push("Enter details.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    pwscheck(el, U) {
      el.innerHTML = `<h4>Prader–Willi syndrome — when to test</h4>
<div class="row">${sel("age", "Age group", [["0", "Birth–2 years"], ["1", "2–6 years"], ["2", "6–12 years"], ["3", "13 years+"]])}</div>
<div class="checks">${chk("hyp", "Hypotonia with poor suck")}${chk("feed", "Feeding difficulty / tube feeding in infancy")}${chk("dev", "Global developmental delay")}${chk("hphag", "Excessive eating / food seeking")}${chk("obes", "Central obesity (if untreated)")}${chk("gen", "Genital hypoplasia / undescended testes")}${chk("short", "Short stature, small hands/feet")}${chk("beh", "Temper tantrums, skin picking, obsessive behaviour")}${chk("sleep", "Daytime sleepiness / sleep apnoea")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const a = +U.$("[data-k=age]", el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        let test = false;
        if (a === 0) test = g("hyp") && (g("feed") || g("gen"));
        else if (a === 1) test = (g("hyp") || g("feed")) && g("dev");
        else if (a === 2) test = g("hphag") && (g("dev") || g("short") || g("obes"));
        else test = g("hphag") && (g("dev") || g("beh")) && (g("gen") || g("short"));
        const n = ["hyp", "feed", "dev", "hphag", "obes", "gen", "short", "beh", "sleep"].filter(g).length;
        if (test) L.push("<b>Testing recommended</b>: DNA methylation analysis of 15q11–q13 (send via genetics).");
        else if (n) L.push("Features not yet sufficient for age-based testing criteria; review over time.");
        else L.push("Tick features.");
        if (test || n >= 3) {
          if (a === 0) L.push("Infant: feeding support (special teats/tube), physiotherapy, consider early growth hormone via endocrinology.");
          else L.push("If confirmed: sleep study before GH, food security plan (locked food), daily exercise, endocrine/behaviour team.");
        }
        if (g("sleep")) L.push("Sleepiness/snoring: sleep study — especially before growth hormone.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
