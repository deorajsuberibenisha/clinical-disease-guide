/* Calculators for batch N-213 (23 Dec 2026): pjicalc, arthrocalc, castcalc, nonucalc, ovcacalc.
   Sources as named on each page: PJI reviews (ICM 2018); NICE NG89; cast-care leaflets; nonunion reviews; NICE CG122. */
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

    pjicalc(el, U) {
      build(el, U, "PJI: simplified ICM 2018 score and strategy", [["crp", "Serum CRP (mg/L)", "e.g. 25"], ["wcc", "Synovial WCC (cells/µL)", "e.g. 4000"], ["pmn", "Synovial neutrophils (%)", "e.g. 85"], ["wks", "Weeks since surgery (or since haematogenous symptom onset)", "e.g. 2"]],
        [["sinus", "Sinus tract to prosthesis"], ["cult2", "Two positive cultures, same organism"], ["ddim", "Raised D-dimer (&gt; 860 ng/mL)"], ["le", "Leukocyte esterase ++ / alpha-defensin positive"], ["haem", "Late haematogenous (previously well-functioning)"], ["loose", "Implant loose on X-ray"], ["septic", "Septic / haemodynamically unstable"]],
        (v, g) => {
          const c = v("crp"), w = v("wcc"), p = v("pmn"), t = v("wks"), L = [];
          if ((!isNaN(c) && (c < 0 || c > 600)) || (!isNaN(w) && (w < 0 || w > 500000)) || (!isNaN(p) && (p < 0 || p > 100)) || (!isNaN(t) && (t < 0 || t > 1040))) return null;
          if (g("septic")) L.push("<b>Septic: blood cultures, empirical IV antibiotics now, urgent surgical source control.</b>");
          if (g("sinus") || g("cult2")) L.push("<b>Major criterion met: PJI confirmed.</b>");
          else {
            const acute = !isNaN(t) && (g("haem") ? t <= 3 : t <= 6);
            let s = 0;
            if (!isNaN(c) && c > (acute ? 100 : 10)) s += 2;
            if (g("ddim")) s += 2;
            if (!isNaN(w) && w > (acute ? 10000 : 3000)) s += 3;
            if (g("le")) s += 3;
            if (!isNaN(p) && p > (acute ? 90 : 80)) s += 2;
            L.push(`Pre-operative minor score ${s}: ${s >= 6 ? "<b>infected</b>" : s >= 2 ? "possibly infected — intraoperative samples/histology" : "infection unlikely"}.`);
          }
          if (!isNaN(t)) {
            const dair = (g("haem") ? t <= 3 : t <= 4) && !g("loose");
            L.push(dair ? "Acute with stable implant: DAIR with modular exchange (success 41–92%)." : "Chronic or loose implant: one- or two-stage exchange (two-stage gold standard for difficult cases).");
          }
          L.push("Aspirate before antibiotics (unless septic); send 3–5 tissue samples; rifampicin combination for staphylococci with retained implant.");
          return L;
        });
    },

    arthrocalc(el, U) {
      build(el, U, "After arthroplasty: VTE prophylaxis and red flags", [["day", "Days since surgery", "e.g. 5"], ["flex", "Knee flexion (degrees; knee only)", "e.g. 95"]],
        [["hip", "Hip replacement (untick = knee)"], ["bleed", "High bleeding risk"], ["af", "Already on anticoagulant"], ["ooze", "Wound ooze"], ["short", "Sudden pain, short rotated leg (hip)"], ["fall", "Fall with new thigh/knee pain"], ["calf", "Calf swelling / breathlessness"], ["fever", "Fever / red hot joint"]],
        (v, g) => {
          const d = v("day"), f = v("flex"), L = [];
          if ((!isNaN(d) && (d < 0 || d > 3650)) || (!isNaN(f) && (f < 0 || f > 160))) return null;
          if (g("af")) L.push("Already anticoagulated: resume per surgical plan; no extra prophylaxis.");
          else if (g("bleed")) L.push("High bleeding risk: mechanical prophylaxis; discuss pharmacological timing with surgeon.");
          else L.push(g("hip") ? "Hip (NG89): LMWH 10 days then aspirin 28 days, or LMWH 28 days, or rivaroxaban/apixaban." : "Knee (NG89): aspirin 14 days, or LMWH 14 days, or rivaroxaban/apixaban.");
          if (g("calf")) L.push("<b>Suspected DVT/PE: Doppler/CTPA, treat.</b>");
          if (g("short")) L.push("<b>Hip dislocation: X-ray, reduction under sedation, review components.</b>");
          if (g("fall")) L.push("<b>Possible periprosthetic fracture: X-ray, orthopaedics (Vancouver classification for hips).</b>");
          if (g("fever") || (g("ooze") && !isNaN(d) && d > 7)) L.push("<b>Possible PJI: surgical review, CRP, aspiration — no blind antibiotics.</b>");
          else if (g("ooze")) L.push("Early ooze: dressing, monitor; review if persisting &gt; 5–7 days.");
          if (!g("hip") && !isNaN(f) && !isNaN(d) && d >= 42 && d <= 90 && f < 90) L.push("Flexion &lt; 90° at 6–12 weeks: intensive physio, consider manipulation under anaesthesia.");
          return L;
        });
    },

    castcalc(el, U) {
      build(el, U, "Cast problem triage", [],
        [["pain", "Increasing pain not relieved by elevation/analgesia"], ["stretch", "Pain on passive stretch of fingers/toes"], ["numb", "Numbness / persistent pins and needles / burning"], ["colour", "Pale, blue or cold digits"], ["move", "Cannot move digits"], ["tight", "Cast feels tight / swelling"], ["smell", "Odour, discharge, staining or local heat"], ["fever", "Fever"], ["loose", "Cast loose, soft or cracked"], ["calf", "Calf pain/swelling in leg cast"], ["neuro", "Neuropathy or young child (cannot report)"]],
        (v, g) => {
          const L = [];
          const nv = g("stretch") || g("numb") || g("colour") || g("move") || g("pain");
          if (nv) L.push("<b>EMERGENCY: split cast and padding to skin, elevate to heart level, urgent orthopaedic review (compartment syndrome?).</b>");
          if (g("smell") || g("fever")) L.push("<b>Remove/window cast today to inspect skin (pressure sore/infection).</b>");
          if (g("calf")) L.push("<b>Suspected DVT: urgent assessment and Doppler.</b>");
          if (g("tight") && !nv) L.push("Elevate, move free joints; review within hours if not improved.");
          if (g("loose")) L.push("Cast change/repair at fracture clinic.");
          if (g("neuro")) L.push("High-risk patient: low threshold for cast check.");
          if (!L.length) L.push("No warning signs ticked: routine advice — elevate, keep dry, exercise free joints.");
          return L;
        });
    },

    nonucalc(el, U) {
      build(el, U, "Fracture healing problem helper", [["mon", "Months since fracture", "e.g. 7"], ["cort", "Cortices bridged on CT/X-ray (0–4)", "e.g. 1"], ["crp", "CRP (mg/L)", "e.g. 4"]],
        [["progress", "Healing progressing on last 3 months' films"], ["callus", "Abundant callus (hypertrophic)"], ["open", "Original open fracture / previous infection"], ["sinus", "Draining sinus"], ["smoke", "Smoker / tobacco user"], ["dm", "Diabetes"], ["nsaid", "Regular NSAIDs"], ["vitd", "Vitamin D deficiency / malnutrition"], ["implant", "Broken/loose implant"]],
        (v, g) => {
          const m = v("mon"), c = v("cort"), r = v("crp"), L = [];
          if ((!isNaN(m) && (m < 0 || m > 240)) || (!isNaN(c) && (c < 0 || c > 4 || c % 1)) || (!isNaN(r) && (r < 0 || r > 600))) return null;
          if (!isNaN(c) && c >= 3) L.push("≥ 3 cortices bridged: likely united.");
          else if (!isNaN(m)) L.push(m >= 9 && !g("progress") ? "<b>Nonunion (≥ 9 months, no progress).</b>" : m >= 3 ? "Delayed union — monitor and optimise." : "Early — healing expected; re-image.");
          const inf = g("sinus") || g("open") || (!isNaN(r) && r > 10);
          if (inf) L.push("<b>Infection possible: cultures/biopsy; staged debridement if infected.</b>");
          L.push(g("callus") ? "Hypertrophic pattern: mechanical problem — more stable fixation." : "Atrophic/oligotrophic pattern: biological problem — debridement and bone graft.");
          if (g("implant")) L.push("Implant failure: revision fixation (exchange nail/plate).");
          const mods = [];
          if (g("smoke")) mods.push("stop smoking/tobacco");
          if (g("dm")) mods.push("optimise glycaemia");
          if (g("nsaid")) mods.push("stop NSAIDs");
          if (g("vitd")) mods.push("replete vitamin D/nutrition");
          if (mods.length) L.push("Modifiable: " + mods.join(", ") + ".");
          return L;
        });
    },

    ovcacalc(el, U) {
      build(el, U, "Risk of Malignancy Index (RMI I) and pathway", [["ca", "CA125 (IU/mL)", "e.g. 120"], ["us", "Ultrasound features count (0–5)", "e.g. 2"], ["age", "Age (years)", "e.g. 58"]],
        [["post", "Postmenopausal"], ["sympt", "Persistent bloating/satiety/pelvic pain &gt; 12 times a month"], ["asc", "Ascites or omental cake"], ["fam", "BRCA/Lynch or strong family history"]],
        (v, g) => {
          const ca = v("ca"), u = v("us"), a = v("age"), L = [];
          if ((!isNaN(ca) && (ca < 0 || ca > 100000)) || (!isNaN(u) && (u < 0 || u > 5 || u % 1)) || (!isNaN(a) && (a < 10 || a > 110))) return null;
          if (!isNaN(ca) && !isNaN(u)) {
            const U2 = u === 0 ? 0 : u === 1 ? 1 : 3, M = g("post") ? 3 : 1, rmi = U2 * M * ca;
            L.push(`RMI = ${U2} × ${M} × ${ca} = <b>${rmi.toFixed(0)}</b>.`);
            L.push(rmi >= 250 ? "<b>RMI ≥ 250: refer to gynaecological oncology MDT; CT chest/abdomen/pelvis.</b>" : "RMI &lt; 250: gynaecology review; consider repeat imaging/MDT if concern.");
          } else if (g("sympt")) L.push("Persistent symptoms: CA125 and pelvic/abdominal ultrasound (see current NICE NG12 thresholds).");
          if (g("asc")) L.push("<b>Ascites/omental disease: urgent suspected-cancer referral.</b>");
          if (!isNaN(a) && a < 40) L.push("Age &lt; 40: AFP, hCG (and LDH) for germ cell tumour.");
          if (g("fam")) L.push("Genetic counselling/testing; confirmed cancers need germline + tumour BRCA/HRD testing.");
          L.push("CA125 may be normal in early disease and raised in benign conditions.");
          return L;
        });
    }
  });
})();
