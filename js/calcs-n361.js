/* N-361 calculators: pregsxcalc, iudcalc, artcalc, pcbcalc, pillcalc. Sources on each page (NICE NG201, FSRH IUC 2023, HFEA, NHS GGC PCB guideline, FSRH missed pill/interaction summaries). */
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
    pregsxcalc(el, U) {
      build(el, U, "Pregnancy symptom check", [["wk", "Gestation (weeks)", "e.g. 30"], ["sbp", "Systolic BP (mmHg)", "e.g. 118"]], [["hb", "Heartburn"], ["con", "Constipation or piles"], ["cramp", "Leg cramps"], ["back", "Back or pelvic girdle pain"], ["ctp", "Tingling/numb fingers"], ["sw", "Sudden face/hand swelling, headache or visual change"], ["itch", "Itching of palms/soles without rash"], ["calf", "One-sided calf swelling/pain"]], (v, g) => {
        const w = v("wk"), s = v("sbp"), L = [];
        if (!n(w) || w < 1 || w > 43 || !n(s) || s < 60 || s > 250) return null;
        if (s >= 140 || (g("sw") && w >= 20)) L.push("Pre-eclampsia concern (" + (s >= 140 ? "SBP " + s : "symptoms") + "): same-day obstetric assessment — urine protein, bloods.");
        if (g("itch")) L.push("Itch palms/soles: bile acids and LFT (obstetric cholestasis).");
        if (g("calf")) L.push("Unilateral calf swelling: DVT — compression Doppler today.");
        if (g("hb")) L.push("Heartburn: small meals, avoid late eating, raise bed head; antacid/alginate; famotidine/PPI if severe.");
        if (g("con")) L.push("Constipation/piles: fibre, fluids, ispaghula or lactulose; avoid straining.");
        if (g("cramp")) L.push("Cramps: calf stretching, hydration; reassure.");
        if (g("back")) L.push("Back/pelvic pain: physiotherapy, support belt, paracetamol.");
        if (g("ctp")) L.push("Carpal tunnel: night wrist splints; usually resolves after birth.");
        if (L.length === 0) L.push("No symptoms entered; BP " + s + " normal — routine antenatal care.");
        return L;
      });
    },
    iudcalc(el, U) {
      build(el, U, "IUD/IUS advisor", [["age", "Age at insertion (years)", "e.g. 32"], ["yrs", "Years since insertion", "e.g. 4"]], [["ius", "LNG-IUS 52 mg (not copper)"], ["thread", "Threads not felt"], ["preg", "Positive pregnancy test"], ["pain", "Pelvic pain/fever/discharge"], ["ec", "Wants emergency contraception (sex ≤ 5 days ago)"]], (v, g) => {
        const a = v("age"), y = v("yrs"), L = [];
        if (!n(a) || a < 12 || a > 60 || !n(y) || y < 0 || y > 30) return null;
        if (g("ec")) { L.push("Copper IUD within 5 days (or 5 days after earliest ovulation) is the most effective emergency contraception."); return L; }
        if (g("preg")) L.push("Pregnant with device: exclude ectopic (ultrasound); remove if threads visible and < 12 weeks.");
        if (g("thread")) L.push("Threads missing: condoms/abstain, pregnancy test, ultrasound to locate device (X-ray if not in uterus).");
        if (g("pain")) L.push("Possible PID: STI tests, antibiotics; device can usually stay; exclude perforation/ectopic.");
        const limit = g("ius") ? (a >= 45 ? 55 - a : 8) : (a >= 40 ? 60 - a : 10);
        L.push((g("ius") ? "LNG-IUS 52 mg" : "Copper IUD (≥ 300 mm²)") + " valid for contraception " + (g("ius") ? (a >= 45 ? "until age 55" : "8 years") : (a >= 40 ? "until menopause" : "per device licence (5–10 years)")) + (y > limit ? " — replace now / use backup." : " — " + Math.max(0, limit - y).toFixed(0) + " year(s) left" + (!g("ius") && a < 40 ? " if a 10-year device (check licence)." : " (approx.).")));
        return L;
      });
    },
    artcalc(el, U) {
      build(el, U, "Pregnancy after IVF", [["age", "Maternal age (years)", "e.g. 38"], ["n", "Number of fetuses", "e.g. 1"]], [["donor", "Donor eggs/embryos"], ["pain", "Abdominal pain or bleeding in early pregnancy"], ["ohss", "Bloating, distension or breathlessness after stimulation"], ["htn", "Chronic hypertension, CKD or diabetes"]], (v, g) => {
        const a = v("age"), k = v("n"), L = [];
        if (!n(a) || a < 15 || a > 65 || !n(k) || k < 0 || k > 6 || k % 1 !== 0) return null;
        if (g("ohss")) L.push("Possible OHSS: FBC (haematocrit), U&E, ultrasound; admit if severe; thromboprophylaxis.");
        if (g("pain")) L.push("Pain/bleeding: ultrasound — exclude ectopic and heterotopic pregnancy even if intrauterine sac seen.");
        if (k === 0) L.push("No fetus confirmed yet: early TVUS for location and number.");
        if (k >= 2) L.push(k + " fetuses: multiple-pregnancy pathway (chorionicity, consultant care, preterm risk).");
        const pe = g("donor") || g("htn") || a >= 40 || k >= 2;
        L.push(pe ? "Pre-eclampsia risk raised: aspirin 150 mg nightly from 12 weeks; BP/urine monitoring." : "IVF itself is a moderate risk factor: assess for aspirin with other factors.");
        L.push("Screen for gestational diabetes; serial growth scans; consultant-led care" + (a >= 40 ? " (age ≥ 40)." : "."));
        return L;
      });
    },
    pcbcalc(el, U) {
      build(el, U, "Postcoital bleeding", [["age", "Age (years)", "e.g. 34"], ["mo", "Duration (months)", "e.g. 2"]], [["post", "Postmenopausal"], ["susp", "Cervix looks suspicious (irregular, friable mass)"], ["screen", "Cervical screening not up to date or abnormal"], ["sti", "Positive chlamydia/gonorrhoea"], ["polyp", "Polyp seen"], ["ectrop", "Ectropion seen"]], (v, g) => {
        const a = v("age"), m = v("mo"), L = [];
        if (!n(a) || a < 12 || a > 100 || !n(m) || m < 0 || m > 240) return null;
        if (g("post")) { L.push("Postmenopausal: investigate as postmenopausal bleeding (ultrasound endometrial thickness, gynae referral)."); return L; }
        if (g("susp")) L.push("Suspicious cervix: urgent colposcopy (within 2 weeks).");
        if (g("screen")) L.push("Screening due/abnormal: HPV/cytology now; colposcopy per result.");
        if (g("sti")) L.push("Cervicitis: treat (doxycycline for chlamydia), partner notification, retest.");
        if (g("polyp")) L.push("Cervical polyp: avulsion and histology.");
        if (g("ectrop") && !g("susp")) L.push("Ectropion: reassure; consider changing oestrogen contraception; ablation if persistent.");
        if (!g("susp") && m >= 3 && a >= 40) L.push("Persistent ≥ 3 months, age ≥ 40: gynaecology/colposcopy referral.");
        else if (!g("susp") && L.length === 0) L.push("Normal cervix and screening: STI tests; many resolve within 6 months; refer if persists.");
        return L;
      });
    },
    pillcalc(el, U) {
      build(el, U, "Missed pill advisor", [["missed", "Pills missed (or hours late ÷ 24)", "e.g. 2"], ["week", "Week of pack (1–3)", "e.g. 1"]], [["pop", "Progestogen-only pill (not combined)"], ["sex", "Unprotected sex in last 7 days"], ["inducer", "Taking enzyme inducer (rifampicin, carbamazepine…)"], ["vomit", "Vomited within 3 h of pill"]], (v, g) => {
        const k = v("missed"), wk = v("week"), L = [];
        if (!n(k) || k < 0 || k > 21 || !n(wk) || wk < 1 || wk > 3 || wk % 1 !== 0) return null;
        if (g("inducer")) L.push("Enzyme inducer: pills unreliable — long-term rifampicin → switch to IUD/DMPA; short-term → condoms during and 28 days after.");
        const miss = k + (g("vomit") ? 1 : 0);
        if (g("pop")) {
          if (miss > 0) L.push("POP late (> 3 h, or > 12 h desogestrel): take now, condoms 2 days" + (g("sex") ? "; emergency contraception advised (sex since late pill)." : "."));
          else L.push("POP taken on time: no action.");
          return L;
        }
        if (miss < 1) L.push("< 24 h late: take it now, no extra precautions.");
        else if (miss < 2) L.push("1 pill missed: take it now (even 2 in a day); no extra precautions.");
        else {
          L.push(miss + " pills missed: take most recent missed pill, condoms for 7 days.");
          if (wk === 1 && g("sex")) L.push("Week 1 with sex in last 7 days: emergency contraception (copper IUD best, or oral).");
          if (wk === 3) L.push("Week 3: finish active pills and omit the pill-free break.");
        }
        return L;
      });
    }
  });
})();
