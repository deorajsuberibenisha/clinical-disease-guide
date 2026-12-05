/* New-disease batch N-25 calculators (4 Dec 2026, scheduled run). File: js/calcs-n25.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  /* nortoncheck: Merck Pressure injuries (Feb 2026) — Norton scale, <14 high risk */
  nortoncheck(el, U) {
    const o = (k, t, a) => sel(k, t, a.map((x, i) => [4 - i, `${4 - i} = ${x}`]));
    el.innerHTML = `<h4>Norton scale (pressure injury risk)</h4><div class="row">${o("ph", "Physical condition", ["Good", "Fair", "Poor", "Very bad"])}${o("me", "Mental condition", ["Alert", "Apathetic", "Confused", "Stupor"])}${o("ac", "Activity", ["Ambulant", "Walks with help", "Chair-bound", "Bed-bound"])}${o("mo", "Mobility", ["Full", "Slightly impaired", "Very limited", "Immobile"])}${o("in", "Incontinence", ["None", "Occasional", "Usually urine", "Urine and faeces"])}</div><div class="checks" style="margin-top:8px">${chk("red", "Non-blanchable redness over a bony point")}${chk("chair", "Spends hours in a chair")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), out = U.$(".out", el), L = [];
      const s = ["ph", "me", "ac", "mo", "in"].reduce((a, k) => a + Number(g(k).value), 0);
      L.push(`Norton score <b>${s}/20</b> — ${s < 14 ? "<b>HIGH RISK</b> (&lt;14)" : "lower risk (≥14) — still use clinical judgement"}.`);
      if (s < 14) L.push("Turn at least every 2 h (written schedule, 30° tilt), pressure-relieving surface, heel protection, daily skin checks, keep skin clean and dry (zinc barrier), nutrition review, minimise sedatives.");
      if (g("chair").checked) L.push("In a chair: reposition every hour and shift weight every 15 minutes; use a cushion.");
      if (g("red").checked) L.push("<b>Stage 1 pressure injury</b> — remove all pressure from that site now; recheck in good light daily.");
      if (Number(g("in").value) <= 2) L.push("Incontinence: prompt cleaning, pat dry, barrier cream; treat candida.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* periopcheck: Merck Preoperative evaluation (Nov 2026) RCRI risks 0.4/1.0/2.4/5.4%; Postoperative care (Jun 2026) */
  periopcheck(el, U) {
    el.innerHTML = `<h4>Revised Cardiac Risk Index + post-op checks</h4><div class="checks">${chk("hs", "High-risk surgery (vascular, open intrathoracic or intraperitoneal)")}${chk("cad", "Ischaemic heart disease")}${chk("hf", "Heart failure")}${chk("cvd", "Stroke/TIA")}${chk("ins", "Diabetes on insulin")}${chk("cr", "Creatinine &gt;2.0 mg/dL (&gt;177 µmol/L)")}${chk("act", "Active cardiac symptoms (unstable angina, decompensated HF)")}</div><div class="row" style="margin-top:8px"><label>Hours since surgery without urine<input type="number" data-k="nu" placeholder="e.g. 7"></label><label>Age<input type="number" data-k="age" placeholder="e.g. 72"></label></div><div class="checks">${chk("sed", "Sedated / on opioids")}${chk("conf", "New confusion")}${chk("dm", "Diabetes")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const n = ["hs", "cad", "hf", "cvd", "ins", "cr"].filter(c).length, risk = ["0.4%", "1.0%", "2.4%", "5.4%"][Math.min(n, 3)];
      L.push(`RCRI <b>${n}</b> → estimated major cardiac complication risk ≈ <b>${risk}</b>.`);
      if (c("act")) L.push("<b>Active cardiac symptoms: particularly high risk — postpone elective surgery and optimise first.</b>");
      else if (n >= 2) L.push("Elevated risk: optimise BP, HF, glucose; continue beta-blocker if already taking; avoid tachycardia; consider cardiology input.");
      const nu = U.num(g("nu"));
      if (nu >= 6) L.push(`No urine for ${nu} h — check bladder; <b>catheterise</b> if distended/uncomfortable or ≥6–8 h; assess fluids/AKI.`);
      if (c("sed")) L.push("Sedated/opioids: continuous oximetry (or capnometry).");
      if (c("conf") || U.num(g("age")) >= 70) L.push("Delirium: check oxygen, glucose, pain, bladder, electrolytes; stop non-essential and anticholinergic drugs; mobilise.");
      if (c("dm")) L.push("Diabetes: capillary glucose every 1–4 h until eating.");
      L.push("All: VTE prophylaxis + early walking; multimodal analgesia; incentive spirometry if smoker/lung disease; dressing left 24–48 h.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* fallscheck: Merck Falls in older adults (Aug 2025): TUG >12 s, orthostatic BP at 1 and 3 min, psychoactive drugs, drug count */
  fallscheck(el, U) {
    el.innerHTML = `<h4>Falls risk in an older adult</h4><div class="row"><label>Falls in last 6 months<input type="number" data-k="f" placeholder="e.g. 2"></label><label>Timed Up and Go (s)<input type="number" data-k="tug" step="0.5" placeholder="e.g. 18"></label><label>Number of regular medicines<input type="number" data-k="nm" placeholder="e.g. 6"></label></div><div class="row"><label>SBP lying<input type="number" data-k="sl" placeholder="e.g. 140"></label><label>SBP standing (1–3 min)<input type="number" data-k="ss" placeholder="e.g. 112"></label><label>DBP lying<input type="number" data-k="dl" placeholder="e.g. 80"></label><label>DBP standing<input type="number" data-k="ds" placeholder="e.g. 70"></label></div><div class="checks" style="margin-top:8px">${chk("psy", "Takes sedative, sleeping tablet, antidepressant or antipsychotic")}${chk("vis", "Poor vision")}${chk("home", "Home hazards (dark stairs, loose mats, outdoor toilet)")}${chk("syn", "Blackout or palpitations before falling")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), out = U.$(".out", el), L = [];
      const f = n("f"), tug = n("tug"), nm = n("nm"), sd = n("sl") - n("ss"), dd = n("dl") - n("ds");
      if (c("syn")) L.push("<b>Blackout/palpitations: assess for syncope or arrhythmia (ECG)</b> — see Syncope page.");
      if (tug > 12) L.push(`TUG ${tug} s (&gt;12 s): <b>significantly increased fall risk</b>.`);
      if (n("sl") && n("ss") && (sd >= 20 || (n("dl") && n("ds") && dd >= 10))) L.push(`Orthostatic drop ${sd} mmHg systolic${n("dl") && n("ds") ? ` / ${dd} diastolic` : ""} — orthostatic hypotension: review antihypertensives/diuretics, fluids, slow position changes. (≥20/10 cut-off: common definition, not in source.)`);
      if (c("psy")) L.push("Psychoactive drug — the class most linked to falls and injury: reduce or stop if possible.");
      if (nm >= 4) L.push(`${nm} regular medicines — fall risk rises with each drug: medication review.`);
      if (f >= 2 || tug > 12) L.push("Refer for physiotherapy/exercise (balance, strength; tai chi); continue ≥4 months.");
      if (c("vis")) L.push("Vision check (cataract, glasses).");
      if (c("home")) L.push("Home safety: lighting, night lights, mark steps, rails, remove clutter.");
      if (f >= 1) L.push("After any fall: bone health — osteoporosis screening; calcium/vitamin D when appropriate.");
      if (!L.length) L.push("Enter falls, TUG, medicines and lying/standing BP.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* washcheck: WHO drinking-water and sanitation fact sheets (Nov 2026); CDC About handwashing (Feb 2024) */
  washcheck(el, U) {
    el.innerHTML = `<h4>Household WASH check</h4><div class="row">${sel("src", "Main drinking-water source", [["pip", "Piped/protected source on premises"], ["near", "Improved source ≤30 min round trip"], ["far", "Improved source &gt;30 min"], ["unp", "Unprotected spring/well"], ["sur", "River/stream/surface water"]])}${sel("toi", "Toilet", [["own", "Own improved toilet/latrine"], ["sh", "Shared toilet"], ["unimp", "Unimproved pit/hanging latrine"], ["od", "Open defecation"]])}</div><div class="checks" style="margin-top:8px">${chk("trt", "Water boiled/treated before drinking")}${chk("cov", "Storage container covered and clean")}${chk("soap", "Soap and water at handwashing place")}${chk("kid", "Child under 5 in household")}${chk("dia", "Recent diarrhoea/jaundice in household")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const src = g("src").value, toi = g("toi").value;
      const wl = { pip: "safely managed if free of contamination", near: "basic", far: "limited", unp: "unimproved", sur: "surface water (highest risk)" }[src];
      L.push(`Water: <b>${wl}</b>.${(src === "unp" || src === "sur" || !c("trt")) ? " Treat at home before drinking (boil/chlorinate/filter — standard methods)." : ""}`);
      if (!c("cov")) L.push("Cover and clean storage containers — reduces contamination and mosquito breeding.");
      L.push(`Sanitation: <b>${{ own: "basic or better", sh: "limited (shared)", unimp: "unimproved", od: "open defecation — highest risk" }[toi]}</b>.${toi === "od" || toi === "unimp" ? " Build/use an improved toilet; dispose of child faeces safely." : ""}`);
      if (!c("soap")) L.push("<b>No soap/water station</b> — set one up; wash with soap, scrub ≥20 s, at key times (food, toilet, nappies, caring for sick).");
      if (c("kid")) L.push("Under-5 in home: highest WASH-related risk — handwashing before feeding, safe water for drinks/ORS.");
      if (c("dia")) L.push("Recent diarrhoea/jaundice: treat (ORS/zinc), check water source, report clusters via NEWARS.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* occcheck: Merck occupational pulmonary overview + Silicosis (May 2026); Merck Hearing loss (Oct 2026); WHO/ILO 2021 */
  occcheck(el, U) {
    el.innerHTML = `<h4>Work exposure check</h4><div class="row"><label>Years in the job<input type="number" data-k="y" placeholder="e.g. 15"></label><label>Work hours per week<input type="number" data-k="h" placeholder="e.g. 60"></label></div><div class="checks" style="margin-top:8px">${chk("sil", "Silica dust: quarry, stone cutting/crushing, tunnelling, sandblasting, construction, glass, ceramics")}${chk("dust", "Other dusts, fumes, gases, chemicals")}${chk("noise", "Loud noise (must shout to be heard at 1 m)")}${chk("pest", "Pesticide spraying")}${chk("cough", "Cough, breathlessness or weight loss")}${chk("better", "Symptoms better on days off")}${chk("ppe", "Uses a fitted respirator/ear protection")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, y = U.num(g("y")), h = U.num(g("h")), out = U.$(".out", el), L = [];
      if (c("sil")) {
        L.push(`Silica exposure${y ? ` for ${y} years` : ""}: risk of silicosis (${y >= 10 ? "chronic — usually decades" : y >= 5 ? "accelerated form possible after 5–10 years of heavy exposure" : "acute disease after intense exposure"}), TB and lung cancer.`);
        L.push("Silica worker: annual TST/IGRA (treat latent TB); chest x-ray and spirometry surveillance.");
        if (c("cough")) L.push("<b>Symptomatic silica worker: chest x-ray and sputum for TB now.</b>");
      }
      if (c("dust") && c("better")) L.push("Symptoms improve away from work: suspect <b>occupational asthma</b> or other work-related airway disease — spirometry, serial peak flows.");
      else if (c("dust")) L.push("Dust/fume exposure: ask about cough/wheeze; spirometry if symptomatic (occupational COPD ~15% of cases).");
      if (c("noise")) L.push("Noise likely &gt;85 dB: hearing protection; audiometry (loss starts at 4 kHz).");
      if (c("pest")) L.push("Pesticides: protective clothing, safe storage; know organophosphate poisoning signs (see Poisoning page).");
      if (h > 55) L.push(`Working ${h} h/week — long hours were the largest occupational cause of death (stroke, heart disease); check BP and cardiovascular risk. (55 h threshold: WHO/ILO estimate basis, not read here.)`);
      if (!c("ppe") && (c("sil") || c("dust") || c("noise"))) L.push("No protection: reduce exposure — elimination, substitution, engineering (wet cutting, ventilation), administrative limits; PPE last but better than none.");
      if (!L.length) L.push("Tick the exposures and symptoms.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
