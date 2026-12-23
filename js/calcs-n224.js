/* Calculators for batch N-224 (23 Dec 2026): cchcalc, hcwcalc, spaulcalc, donorcalc, ebmcalc.
   Sources as named on each page: WHO climate & health; WHO health-care waste; CDC Spaulding; WHO donor selection 2012; EBM guides. */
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

    cchcalc(el, U) {
      build(el, U, "Climate-health risk actions", [["temp", "Forecast maximum temperature (°C)", "e.g. 36"], ["age", "Patient age (years)", "e.g. 78"]],
        [["diur", "Takes diuretic / ACE-i / ARB / SGLT2i"], ["antichol", "Takes anticholinergic / antipsychotic / TCA"], ["chronic", "Heart, kidney or lung disease / diabetes"], ["preg", "Pregnant"], ["outdoor", "Outdoor manual worker"], ["alone", "Lives alone / limited mobility"], ["dengue", "Dengue reported in area"], ["flood", "Facility in flood / landslide zone"], ["power", "Unreliable power or water at facility"]],
        (v, g) => {
          const t = v("temp"), a = v("age"), L = [];
          if ((!isNaN(t) && (t < -30 || t > 55)) || (!isNaN(a) && (a < 0 || a > 120))) return null;
          const vuln = (!isNaN(a) && (a >= 65 || a < 5)) || g("chronic") || g("preg") || g("outdoor") || g("alone");
          if (!isNaN(t)) L.push(t >= 35 ? "<b>Extreme heat day</b>" + (vuln ? " — high-risk patient" : "") + "." : t >= 30 ? "Hot day" + (vuln ? " — vulnerable patient, give heat advice" : "") + "." : "No heat alert at this temperature.");
          if (vuln && (isNaN(t) || t >= 30)) L.push("Heat advice: fluids, cool rooms, avoid midday sun, check on isolated people, know heat-stroke signs.");
          if (g("diur") && (isNaN(t) || t >= 30)) L.push("Review diuretic/RAAS/SGLT2i doses in heatwave — AKI and dehydration risk; sick-day rules.");
          if (g("antichol")) L.push("Anticholinergics/antipsychotics impair sweating/thermoregulation — extra caution.");
          if (g("outdoor")) L.push("Workers: water, shade, rest breaks, acclimatisation, avoid peak hours.");
          if (g("dengue")) L.push("Dengue: remove standing water, repellents, screens; test febrile patients; report cases.");
          if (g("flood") || g("power")) L.push("Facility: update disaster plan, pre-position stock, backup power/solar and water storage, referral routes.");
          if (!L.length) L.push("Tick risks or enter temperature.");
          return L;
        });
    },

    hcwcalc(el, U) {
      build(el, U, "Waste stream finder", [],
        [["sharp", "Needle / blade / broken glass ampoule"], ["blood", "Soaked with blood or body fluids"], ["tissue", "Body part / placenta / tissue"], ["drug", "Expired or unused medicine"], ["cyto", "Cytotoxic drug or contaminated item"], ["chem", "Chemical (disinfectant, lab reagent)"], ["mercury", "Mercury thermometer / BP device"], ["packaging", "Packaging, paper, food waste"]],
        (v, g) => {
          const L = [];
          if (g("sharp")) L.push("<b>Sharps container</b> (puncture-proof, labelled); seal at ¾ full; never recap; treat by autoclave/shredding or encapsulation.");
          if (g("tissue")) L.push("<b>Pathological (yellow)</b>: high-temperature incineration or burial/placenta pit per national rules and cultural wishes.");
          if (g("cyto")) L.push("<b>Cytotoxic</b>: separate labelled container; high-temperature incineration.");
          else if (g("drug")) L.push("<b>Pharmaceutical</b>: return to pharmacy/supplier; do not flush or mix with general waste.");
          if (g("chem")) L.push("<b>Chemical</b>: labelled container per safety data sheet; neutralise/return.");
          if (g("mercury")) L.push("<b>Mercury</b>: spill kit, sealed container; phase out mercury devices.");
          if (g("blood") && !g("sharp") && !g("tissue")) L.push("<b>Infectious (yellow bag)</b>: autoclave or microwave, then landfill.");
          if (g("packaging") && !L.length) L.push("<b>General (black)</b>: municipal waste/recycle — do not put in infectious bins.");
          if (!L.length) L.push("Tick the item's properties.");
          return L;
        });
    },

    spaulcalc(el, U) {
      build(el, U, "Spaulding reprocessing level", [["temp", "Autoclave temperature (°C)", "e.g. 134"], ["min", "Hold time (minutes)", "e.g. 4"]],
        [["sterile", "Enters sterile tissue or blood (instruments, implants)"], ["mucosa", "Contacts mucous membrane / non-intact skin (endoscope, speculum)"], ["skin", "Contacts intact skin only (BP cuff)"], ["heat", "Heat-sensitive device"], ["single", "Labelled single-use"], ["prion", "Suspected CJD patient"], ["vac", "Pre-vacuum sterilizer"]],
        (v, g) => {
          const t = v("temp"), m = v("min"), L = [];
          if ((!isNaN(t) && (t < 50 || t > 200)) || (!isNaN(m) && (m < 0 || m > 240))) return null;
          if (g("single")) return ["<b>Single-use device: discard — do not reprocess.</b>"];
          if (g("prion")) L.push("<b>Suspected CJD: use single-use instruments or quarantine; follow prion protocol.</b>");
          if (g("sterile")) L.push("<b>Critical: clean then sterilise</b>" + (g("heat") ? " (low-temperature: H₂O₂ plasma or ethylene oxide)." : " (steam autoclave)."));
          else if (g("mucosa")) L.push("<b>Semi-critical: clean then at least high-level disinfection</b> (e.g. glutaraldehyde ≥ 20 min, OPA, peracetic acid); sterilise if heat-tolerant.");
          else if (g("skin")) L.push("Non-critical: clean + low-level disinfection.");
          if (!isNaN(t) && !isNaN(m)) {
            const ok = (t >= 132 && m >= 3 && g("vac")) || (t >= 132 && m >= 10) || (t >= 121 && m >= 30) || (t >= 121 && m >= 15 && g("vac"));
            L.push(`Cycle ${t} °C for ${m} min: ${ok ? "within typical parameters" : "<b>below typical parameters</b> (121 °C 15–30 min, 134 °C 3+ min pre-vacuum)"} — confirm manufacturer IFU; check indicators.`);
          }
          if (!L.length) L.push("Tick device contact type.");
          return L;
        });
    },

    donorcalc(el, U) {
      build(el, U, "Donor eligibility (WHO-based)", [["age", "Age (years)", "e.g. 28"], ["wt", "Weight (kg)", "e.g. 58"], ["hb", "Haemoglobin (g/dL)", "e.g. 13.2"], ["wks", "Weeks since last whole blood donation", "e.g. 16"], ["sbp", "Systolic BP (mmHg)", "e.g. 120"]],
        [["female", "Female"], ["preg", "Pregnant or delivered within 6 months"], ["tattoo", "Tattoo / piercing within 6 months"], ["ill", "Fever / illness / antibiotics in last 2 weeks"], ["risk", "Known HIV/HBV/HCV or injecting drug use"]],
        (v, g) => {
          const a = v("age"), w = v("wt"), h = v("hb"), wk = v("wks"), s = v("sbp"), L = [];
          if ((!isNaN(a) && (a < 10 || a > 100)) || (!isNaN(w) && (w < 20 || w > 250)) || (!isNaN(h) && (h < 3 || h > 22)) || (!isNaN(wk) && (wk < 0 || wk > 2000)) || (!isNaN(s) && (s < 60 || s > 260))) return null;
          const def = [];
          if (g("risk")) def.push("<b>permanent deferral</b> (TTI risk) — counsel/refer");
          if (!isNaN(a) && (a < 18 || a > 65)) def.push(`age ${a} outside 18–65 (national exceptions)`);
          if (!isNaN(w) && w < 50) def.push(`weight ${w} kg &lt; 50 kg${w >= 45 ? " (45 kg acceptable for 350 mL in some systems)" : ""}`);
          const hmin = g("female") ? 12.0 : 13.0;
          if (!isNaN(h) && h < hmin) def.push(`Hb ${h} &lt; ${hmin} g/dL — investigate anaemia`);
          const imin = g("female") ? 16 : 12;
          if (!isNaN(wk) && wk < imin) def.push(`interval ${wk} weeks &lt; ${imin}`);
          if (!isNaN(s) && (s > 180 || s < 90)) def.push(`systolic ${s} outside 90–180`);
          if (g("preg")) def.push("pregnancy/recent delivery");
          if (g("tattoo")) def.push("recent tattoo/piercing");
          if (g("ill")) def.push("recent illness/antibiotics");
          if (isNaN(a) && isNaN(w) && isNaN(h) && !def.length) return ["Enter donor details."];
          if (def.length) { L.push("<b>Defer:</b> " + def.join("; ") + "."); }
          else L.push("<b>Eligible to donate</b> (subject to full questionnaire and national criteria).");
          if (!def.length && ((!isNaN(w) && w < 55) || (!isNaN(a) && a < 23))) L.push("Higher vasovagal risk: fluids before, applied muscle tension, observe.");
          return L;
        });
    },

    ebmcalc(el, U) {
      build(el, U, "NNT and post-test probability", [["cer", "Control event rate (%)", "e.g. 10"], ["eer", "Experimental event rate (%)", "e.g. 6"], ["sens", "Test sensitivity (%)", "e.g. 90"], ["spec", "Test specificity (%)", "e.g. 80"], ["pre", "Pre-test probability (%)", "e.g. 20"]],
        [],
        (v, g) => {
          const c = v("cer"), e = v("eer"), se = v("sens"), sp = v("spec"), p = v("pre"), L = [];
          if ([c, e, se, sp, p].some(x => !isNaN(x) && (x < 0 || x > 100))) return null;
          if (!isNaN(c) && !isNaN(e)) {
            const arr = (c - e) / 100;
            if (c === 0) L.push("Control rate 0 — relative measures undefined.");
            else {
              const rr = e / c;
              L.push(`RR ${rr.toFixed(2)}; RRR ${((1 - rr) * 100).toFixed(0)}%; ARR ${(arr * 100).toFixed(1)}%.`);
              L.push(arr > 0 ? `<b>NNT ${Math.ceil(1 / arr)}</b>` : arr < 0 ? `<b>NNH ${Math.ceil(-1 / arr)}</b> (harm)` : "No difference.");
            }
          }
          if (!isNaN(se) && !isNaN(sp)) {
            const lrp = sp < 100 ? se / (100 - sp) : Infinity, lrn = sp > 0 ? (100 - se) / sp : Infinity;
            L.push(`LR+ ${isFinite(lrp) ? lrp.toFixed(2) : "∞"}; LR− ${isFinite(lrn) ? lrn.toFixed(2) : "∞"}.`);
            if (!isNaN(p) && p > 0 && p < 100 && isFinite(lrp) && isFinite(lrn)) {
              const o = p / (100 - p), pp = o * lrp / (1 + o * lrp) * 100, pn = o * lrn / (1 + o * lrn) * 100;
              L.push(`Pre-test ${p}% → <b>${pp.toFixed(0)}% if positive</b>, <b>${pn.toFixed(1)}% if negative</b>.`);
            }
          }
          if (!L.length) L.push("Enter event rates and/or test accuracy.");
          return L;
        });
    }
  });
})();
