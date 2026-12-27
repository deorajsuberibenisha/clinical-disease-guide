/* Calculators for batch N-87 (9 Dec 2026): obcholplan, adenoplan, rtatype, rasclue, gamblescreen.
   Sources as named on each page: Merck cholestatic liver disease of pregnancy + RCOG GTG 43 + Xu 2026; Merck + NHS adenomyosis;
   Merck renal tubular acidosis + Lu 2026; Merck renovascular hypertension + renal artery stenosis; NHS PGSI. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };
  const r1 = x => Math.round(x * 10) / 10;

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    obcholplan(el, U) {
      el.innerHTML = `<h4>Cholestasis of pregnancy: severity and delivery</h4>
<div class="row">${num("ba", "Peak fasting bile acids (µmol/L)", "e.g. 45")}${num("ga", "Gestation (weeks)", "e.g. 33")}${num("wt", "Weight (kg)", "e.g. 60")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const ba = numv(el, U, "ba"), ga = numv(el, U, "ga"), wt = numv(el, U, "wt"), L = [];
        if (ba === null) { out.innerHTML = "Enter the peak bile acid level."; return; }
        if (isNaN(ba) || ba < 0 || ba > 1000) { out.innerHTML = "Enter bile acids from 0 to 1000 µmol/L."; return; }
        if (ga !== null && (isNaN(ga) || ga < 12 || ga > 42)) { out.innerHTML = "Enter gestation from 12 to 42 weeks."; return; }
        if (wt !== null && (isNaN(wt) || wt < 30 || wt > 200)) { out.innerHTML = "Enter weight from 30 to 200 kg."; return; }
        if (ba <= 10) L.push("Bile acids ≤ 10 µmol/L — not diagnostic of ICP (Merck); repeat if itch persists.");
        else {
          const band = ba >= 100 ? "severe (≥ 100)" : ba >= 40 ? "moderate (40–99)" : ba >= 19 ? "mild (19–39)" : "raised (11–18; above Merck's cut-off, below the RCOG cut-off of 19)";
          L.push(`Bile acids ${ba} µmol/L — <b>${band}</b> (RCOG bands).`);
          if (ba > 40) L.push("Above 40: fetal death more likely — intensified monitoring (Merck; Xu 2026).");
          L.push(ba >= 100 ? "<b>Plan delivery at 36 weeks</b> (Merck)." : "Plan delivery at <b>36–39 weeks</b> (Merck).");
          if (ga !== null && ga >= 36 && ba >= 100) L.push(`Now ${ga} weeks — delivery due now.`);
          if (wt !== null) L.push(`Ursodeoxycholic acid 5 mg/kg = <b>${Math.round(wt * 5)} mg</b> 2–3 times daily; max 7.5 mg/kg = ${Math.round(wt * 7.5)} mg twice daily (Merck). Relieves itch; does not reduce fetal risk.`);
          else L.push("Enter weight for the ursodeoxycholic acid dose.");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    adenoplan(el, U) {
      el.innerHTML = `<h4>Adenomyosis: options</h4>
<div class="checks">${chk("heavy", "Heavy bleeding")}${chk("pain", "Painful periods / pelvic pain")}${chk("anaemia", "Anaemia")}${chk("fert", "Wants future pregnancy")}${chk("fail", "Medical treatment has failed")}${chk("redflag", "Postmenopausal or bleeding between periods")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("redflag")) L.push("<b>Exclude endometrial cancer first — endometrial sampling.</b>");
        if (g("anaemia")) L.push("Treat iron deficiency anaemia (Merck).");
        if (g("pain")) L.push("Pain: NSAID e.g. mefenamic acid (NHS).");
        if (g("heavy")) L.push("Bleeding: tranexamic acid (NHS); levonorgestrel IUS can help (Merck).");
        if (!g("heavy") && !g("pain")) L.push("Tick symptoms to see options.");
        L.push("Other: progestogens, GnRH analogues, uterine artery embolisation (NHS); combined pill often unsuccessful (Merck).");
        if (g("fail")) L.push(g("fert") ? "Wants pregnancy: specialist fertility-sparing options; avoid hysterectomy." : "<b>Hysterectomy</b> — most effective, the only cure (Merck; NHS).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    rtatype(el, U) {
      el.innerHTML = `<h4>RTA type finder (normal anion gap acidosis, no diarrhoea)</h4>
<div class="row">${num("hco3", "Plasma bicarbonate (mEq/L)", "e.g. 14")}${num("k", "Potassium (mmol/L)", "e.g. 2.8")}${num("uph", "Urine pH", "e.g. 6.5")}${num("wt", "Weight (kg)", "e.g. 50")}</div>
<div class="row">${sel("age", "Patient", [["a", "Adult"], ["c", "Child"]])}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const h = numv(el, U, "hco3"), k = numv(el, U, "k"), p = numv(el, U, "uph"), w = numv(el, U, "wt"), child = U.$("[data-k=age]", el).value === "c", L = [];
        if (h === null || k === null) { out.innerHTML = "Enter bicarbonate and potassium."; return; }
        if (isNaN(h) || h < 2 || h > 40) { out.innerHTML = "Enter bicarbonate from 2 to 40 mEq/L."; return; }
        if (isNaN(k) || k < 1 || k > 9) { out.innerHTML = "Enter potassium from 1 to 9 mmol/L."; return; }
        if (p !== null && (isNaN(p) || p < 4 || p > 9)) { out.innerHTML = "Enter urine pH from 4 to 9."; return; }
        if (w !== null && (isNaN(w) || w < 2 || w > 200)) { out.innerHTML = "Enter weight from 2 to 200 kg."; return; }
        let type = "";
        if (k > 5) type = "4";
        else if (k < 3.5) type = (p !== null && p > 5.5) ? "1" : (h >= 12 && h <= 20 ? "2" : (p === null ? "1 or 2" : "2"));
        else type = "unclear";
        if (type === "4") L.push("High potassium → <b>type 4 RTA</b> (Merck). Treat: furosemide 20–40 mg and/or fludrocortisone 0.05–0.2 mg daily (Merck).");
        else if (type === "1") {
          L.push("Low potassium + urine pH > 5.5 → <b>distal (type 1) RTA</b> (Merck; Lu 2026). Check for nephrocalcinosis, Sjögren.");
          if (w !== null) L.push(child ? `Alkali up to 2 mEq/kg = <b>${r1(w * 2)} mEq</b> every 8 h (Merck).` : `Alkali 0.25–0.5 mEq/kg = <b>${r1(w * 0.25)}–${r1(w * 0.5)} mEq</b> every 6 h (Merck).`);
        } else if (type === "2") {
          L.push("Low potassium, bicarbonate 12–20 → <b>proximal (type 2) RTA</b> likely (Merck).");
          if (w !== null) L.push(`Alkali 10–15 mEq/kg/day = <b>${r1(w * 10)}–${r1(w * 15)} mEq/day</b> (Merck).`);
        } else if (type === "1 or 2") L.push("Low potassium: type 1 or 2 — measure urine pH (> 5.5 suggests type 1) (Merck).");
        else L.push("Potassium normal — type not clear from these values; specialist review.");
        if (type !== "4" && type !== "unclear") L.push("Potassium citrate if hypokalaemia or stones; target bicarbonate 22–24 (Merck). NEML sodium bicarbonate 500 mg ≈ 6 mEq.");
        if (w === null && (type === "1" || type === "2")) L.push("Enter weight for the alkali dose.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    rasclue(el, U) {
      el.innerHTML = `<h4>Renovascular hypertension clues</h4>
<div class="checks">${chk("abrupt", "Abrupt onset or sudden worsening of BP")}${chk("age", "Onset before 30 or after 50")}${chk("sbp", "Systolic BP > 180 / resistant hypertension")}${chk("flash", "Flash pulmonary oedema")}${chk("asym", "Kidney sizes differ > 1 cm")}${chk("cr", "Creatinine rose ≥ 50% after ACE inhibitor/ARB")}${chk("bruit", "Abdominal bruit")}${chk("young", "Young woman (FMD pattern)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const n = ["abrupt", "age", "sbp", "flash", "asym", "cr", "bruit"].filter(g).length;
        L.push(n === 0 ? "No clues ticked — renovascular cause less likely." : `<b>${n} clue${n > 1 ? "s" : ""}</b> — ${n >= 2 ? "high suspicion: duplex ultrasound or CT angiography" : "consider duplex ultrasound"} (Merck).`);
        if (g("cr")) L.push("Creatinine rise ≥ 50% after ACEi/ARB suggests bilateral stenosis — stop the drug and image (Merck).");
        if (g("flash")) L.push("Flash pulmonary oedema — specialist; a reason to consider revascularisation (Merck).");
        if (g("young")) L.push("Young woman: think FMD — angioplasty cures ~90% (Merck).");
        else if (n) L.push("Atherosclerotic RAS: medical therapy (BP control, statin, antiplatelet); stenting added no benefit in CORAL (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    gamblescreen(el, U) {
      const Q = ["Bet more than you could really afford to lose?", "Needed to gamble with larger amounts to get the same excitement?", "Gone back another day to try to win back money you lost?", "Borrowed money or sold anything to get money to gamble?", "Felt you might have a problem with gambling?", "Gambling caused you any health problems, including stress or anxiety?", "People criticised your betting or said you had a gambling problem?", "Gambling caused financial problems for you or your household?", "Felt guilty about the way you gamble or what happens when you gamble?"];
      const o = [["0", "Never (0)"], ["1", "Sometimes (1)"], ["2", "Most of the time (2)"], ["3", "Almost always (3)"]];
      el.innerHTML = `<h4>Problem Gambling Severity Index (past 12 months)</h4>
<div class="row">${Q.map((q, i) => sel("q" + i, q, o)).join("")}</div>
<div class="checks">${chk("suic", "Any thoughts of suicide or self-harm")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        let s = 0; for (let i = 0; i < 9; i++) s += +U.$(`[data-k=q${i}]`, el).value;
        const L = [];
        const band = s === 0 ? "no problem" : s <= 2 ? "low level of problems" : s <= 7 ? "moderate level of problems" : "problem gambling with negative consequences";
        L.push(`PGSI score <b>${s}/27</b> — ${band}${s >= 8 ? " (NHS: 8 or more)" : ""}.`);
        if (U.$("[data-k=suic]", el).checked) L.push("<b>Suicidal thoughts — urgent risk assessment and psychiatric care</b> (one-third have suicidal thoughts — Bissig 2026).");
        if (s >= 3) L.push("Offer CBT, self-exclusion/blocking, money control, peer support (Bissig 2026; NHS).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
