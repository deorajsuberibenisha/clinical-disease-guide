/* N-323 calculators: hocalc, nbdcalc, yawscalc, burulicalc, hatcalc. Sources on each page (HO prophylaxis reviews, SCI NBD guidelines, WHO yaws, WHO Buruli ulcer, WHO HAT 2024). */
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
    hocalc(el, U) {
      build(el, U, "Heterotopic ossification tool", [["weeks", "Weeks since surgery/injury", "e.g. 4"], ["egfr", "eGFR (mL/min/1.73m²)", "e.g. 80"]], [["prior", "Previous HO / revision hip"], ["neuro", "Spinal cord or brain injury"], ["swell", "Warm swollen joint, reduced ROM"], ["dvtx", "DVT excluded"], ["gi", "Peptic ulcer / GI bleed history"], ["func", "Mature HO limiting function"]], (v, g) => {
        const w = v("weeks"), e = v("egfr"), L = [];
        if (!n(w) || w < 0 || w > 520 || !n(e) || e < 0 || e > 200) return null;
        const nsaidOk = e >= 30 && !g("gi");
        if (g("prior") && w < 1) L.push("High-risk surgery: prophylaxis — " + (nsaidOk ? "indomethacin 50 mg bd × 7 days with PPI, or single 7 Gy RT." : "single-dose 7 Gy RT (NSAID unsuitable)."));
        if (g("swell")) L.push(g("dvtx") ? "Suspected HO: ALP, ultrasound or bone scan (X-ray positive after 3–6 weeks); gentle ROM physio." : "Warm swollen limb: exclude DVT first (Doppler), and infection.");
        if (g("neuro")) L.push("Neuro injury: daily range-of-motion; monitor hips/knees/elbows.");
        if (g("func")) L.push(w >= 26 ? "Mature HO limiting function: consider excision + postoperative prophylaxis." : "Wait for maturity (often 6–12 months) before excision.");
        if (!L.length) L.push("No HO-specific action: continue mobilisation; review if pain/stiffness develops.");
        return L;
      });
    },
    nbdcalc(el, U) {
      build(el, U, "Neurogenic bowel tool", [["level", "Lesion level (1=above T6, 2=T6–L1, 3=conus/cauda)", "e.g. 2"], ["mins", "Time for bowel care (minutes)", "e.g. 40"], ["acc", "Accidents per month", "e.g. 2"]], [["prog", "Structured programme already used"], ["tai", "Transanal irrigation tried"], ["ad", "Headache/BP surge during bowel care"]], (v, g) => {
        const lv = v("level"), m = v("mins"), a = v("acc"), L = [];
        if (!n(lv) || ![1, 2, 3].includes(lv) || !n(m) || m < 0 || m > 300 || !n(a) || a < 0 || a > 100) return null;
        L.push(lv === 3 ? "Areflexic (LMN) bowel: daily or twice-daily manual evacuation; aim for firm, formed stool." : "Reflexic (UMN) bowel: daily/alternate-day programme after a meal; suppository or digital stimulation; soft-formed stool.");
        if (lv === 1 || g("ad")) L.push("Autonomic dysreflexia risk: stop stimulus, sit up, loosen clothing, check BP; treat if SBP stays > 150.");
        const poor = m > 60 || a >= 1;
        if (poor && !g("prog")) L.push("Optimise programme first: timing, fibre, fluids, laxatives.");
        else if (poor && !g("tai")) L.push("Programme insufficient: transanal irrigation.");
        else if (poor) L.push("Failed irrigation: consider ACE or colostomy (surgical referral).");
        else L.push("Programme effective: annual review.");
        return L;
      });
    },
    yawscalc(el, U) {
      build(el, U, "Yaws tool", [["wt", "Weight (kg)", "e.g. 20"]], [["endemic", "Lives/lived in endemic area"], ["lesion", "Papilloma or chronic ulcer"], ["bone", "Bone pain / dactylitis"], ["conf", "DPP or PCR positive"], ["fail", "Persistent lesion after azithromycin"], ["allergy", "Macrolide intolerance"]], (v, g) => {
        const w = v("wt"), L = [];
        if (!n(w) || w < 2 || w > 200) return null;
        const dose = Math.min(Math.round(w * 30), 2000);
        if (!g("endemic")) L.push("Not from endemic area: yaws unlikely — consider syphilis, tropical ulcer, other causes.");
        else if (g("lesion") || g("bone")) L.push(g("conf") ? "Confirmed yaws." : "Clinical yaws suspected: confirm with DPP (and lesion PCR incl. H. ducreyi) where available.");
        if (g("endemic") && (g("lesion") || g("bone"))) {
          L.push(g("fail") || g("allergy") ? "Benzathine penicillin single IM dose (azithromycin failure/intolerance)." : "Azithromycin single oral dose " + dose + " mg (30 mg/kg, max 2 g).");
          L.push("Treat contacts (TTT) or whole community (TCT) per programme.");
        }
        return L;
      });
    },
    burulicalc(el, U) {
      build(el, U, "Buruli ulcer tool", [["wt", "Weight (kg)", "e.g. 30"], ["size", "Largest lesion diameter (cm)", "e.g. 6"], ["week", "Treatment week (0 if not started)", "e.g. 0"]], [["pcr", "IS2404 PCR positive"], ["joint", "Lesion over a joint"], ["worse", "Lesion worsening on treatment"], ["hiv", "HIV positive"]], (v, g) => {
        const w = v("wt"), s = v("size"), wk = v("week"), L = [];
        if (!n(w) || w < 2 || w > 200 || !n(s) || s < 0 || s > 100 || !n(wk) || wk < 0 || wk > 52) return null;
        const r = Math.min(Math.round(w * 10), 600), c = Math.min(Math.round(w * 7.5), 500);
        L.push(g("pcr") ? "Confirmed Buruli ulcer." : "Suspected: send IS2404 PCR (swab/FNA); may start treatment if clinically typical.");
        if (wk < 8) L.push("Rifampicin " + r + " mg once daily + clarithromycin " + c + " mg twice daily for 8 weeks" + (wk > 0 ? " (week " + wk + ")." : "."));
        else L.push("8-week course complete: continue dressings until healed; follow 12 months.");
        L.push(s > 15 ? "Category III size: antibiotics + surgical debridement/graft to speed healing." : s > 5 ? "Category II: antibiotics + dressings; surgery if slow healing." : "Category I: antibiotics + dressings.");
        if (g("worse") && wk > 0 && wk <= 12) L.push("Worsening during treatment: likely paradoxical reaction — continue antibiotics.");
        if (g("joint")) L.push("Over joint: physiotherapy and splinting to prevent contracture.");
        if (g("hiv")) L.push("HIV: start ART; check rifampicin interactions.");
        return L;
      });
    },
    hatcalc(el, U) {
      build(el, U, "Sleeping sickness tool", [["age", "Age (years)", "e.g. 30"], ["wt", "Weight (kg)", "e.g. 60"], ["csf", "CSF WBC (/µL; 0 if LP not done)", "e.g. 20"]], [["rhod", "Rhodesiense (East Africa)"], ["conf", "Trypanosomes seen / confirmed"], ["food", "Can take with food, complete 10 days"]], (v, g) => {
        const a = v("age"), w = v("wt"), c = v("csf"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(w) || w < 1 || w > 250 || !n(c) || c < 0 || c > 5000) return null;
        if (!g("conf")) { L.push("Confirm: blood films/buffy coat, chancre or node aspirate; serology (CATT/RDT) for gambiense. Exclude malaria."); return L; }
        const elig = a >= 6 && w >= 20 && g("food");
        if (g("rhod")) L.push(elig ? "Rhodesiense: fexinidazole 10 days with food (no LP needed for staging)." : "Rhodesiense, fexinidazole ineligible: suramin (stage 1) or melarsoprol (stage 2) — specialist.");
        else if (elig && c < 100) L.push("Gambiense, CSF WBC < 100: fexinidazole 10 days with food.");
        else if (c >= 100) L.push("Gambiense, CSF WBC ≥ 100 (severe stage 2): NECT (nifurtimox-eflornithine).");
        else L.push("Gambiense, fexinidazole ineligible: pentamidine (stage 1) or NECT (stage 2) — specialist.");
        L.push("Follow for relapse up to 24 months.");
        return L;
      });
    }
  });
})();
