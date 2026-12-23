/* N-233 calculators: hbsercalc, sysercalc, hbecalc, adrtcalc, faecalcalc. Sources on each page: CDC HBV serology; CDC syphilis algorithms; HbA2 studies/UK SCT; Endocrine Society AI; NICE DG11/DG30. */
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
    hbsercalc(el, U) {
      build(el, U, "Hepatitis B serology pattern", [["dna", "HBV DNA (IU/mL) if known", "e.g. 2500"], ["alt", "ALT (U/L) if known", "e.g. 60"]], [["sag", "HBsAg positive"], ["core", "Total anti-HBc positive"], ["igm", "IgM anti-HBc positive"], ["sab", "Anti-HBs positive (≥ 10)"], ["eag", "HBeAg positive"], ["immuno", "Planned chemotherapy/rituximab/biologic"], ["preg", "Pregnant"]], (v, g) => {
        const d = v("dna"), a = v("alt"), L = [];
        if ((n(d) && (d < 0 || d > 1e10)) || (n(a) && (a < 0 || a > 10000))) return null;
        if (g("sag")) {
          if (g("igm")) L.push("HBsAg + IgM anti-HBc: acute hepatitis B (or flare of chronic) — supportive care, repeat HBsAg at 6 months.");
          else L.push("HBsAg + (IgG) anti-HBc: chronic hepatitis B — assess HBeAg, HBV DNA, ALT, fibrosis, HDV/HIV, HCC risk.");
          if (n(d) && n(a) && d > 2000 && a > 40) L.push("HBV DNA > 2000 with raised ALT: meets treatment criteria — tenofovir (WHO 2024).");
          if (g("eag")) L.push("HBeAg positive: high replication/infectivity.");
          if (g("immuno")) L.push("Before immunosuppression: start antiviral prophylaxis (tenofovir/entecavir).");
          if (g("preg")) L.push("Pregnancy: tenofovir from 28 weeks if HBV DNA ≥ 200,000 or HBeAg+; baby birth-dose vaccine + HBIG within 24 h.");
          L.push("Vaccinate household contacts; avoid alcohol.");
        } else if (g("core") && g("sab")) {
          L.push("Anti-HBc + anti-HBs: resolved infection, immune.");
          if (g("immuno")) L.push("Rituximab/HSCT: prophylaxis; other immunosuppression: monitor HBV DNA/ALT.");
        } else if (g("core") && !g("sab")) {
          L.push(g("igm") ? "IgM anti-HBc only: window period of acute infection — check HBV DNA, repeat in weeks." : "Isolated anti-HBc: usually resolved infection with waned anti-HBs; also false positive, occult HBV or window period.");
          L.push("Check HBV DNA if immunosuppressed or liver disease; consider one vaccine dose and recheck anti-HBs.");
          if (g("immuno")) L.push("Before rituximab: antiviral prophylaxis.");
        } else if (g("sab")) L.push("Anti-HBs only: immune from vaccination.");
        else L.push("All negative: susceptible — vaccinate (3 doses).");
        return L;
      });
    },
    sysercalc(el, U) {
      build(el, U, "Syphilis serology interpretation", [["rpr", "RPR/VDRL titre (e.g. 16 for 1:16; 0 if non-reactive)", "e.g. 16"], ["prev", "Previous titre (if follow-up)", "e.g. 64"], ["mo", "Months since treatment (if follow-up)", "e.g. 6"]], [["trep", "Treponemal test (EIA/TPHA/rapid) positive"], ["tppa", "Second treponemal (TPPA) positive"], ["treated", "Documented previous adequate treatment"], ["preg", "Pregnant"], ["neuro", "Neurological, ocular or otic symptoms"], ["pen", "Penicillin allergy"]], (v, g) => {
        const r = v("rpr"), p = v("prev"), m = v("mo"), L = [];
        if (!n(r) || r < 0 || r > 4096 || (n(p) && (p < 0 || p > 4096)) || (n(m) && (m < 0 || m > 120))) return null;
        if (n(p) && p > 0 && n(m)) {
          const fold = r > 0 ? p / r : 99;
          if (r >= p * 4) L.push("Fourfold rise (1:" + p + " → 1:" + r + "): reinfection or treatment failure — retreat, test HIV, consider LP.");
          else if (fold >= 4) L.push("Fourfold or greater fall: adequate response.");
          else L.push(m >= 12 ? "No fourfold fall by " + m + " months: possible failure or serofast — reassess, consider LP/retreat." : "Fall < fourfold so far at " + m + " months: continue follow-up (expect by 6–12 months).");
          return L;
        }
        if (!g("trep") && r === 0) { L.push("Both non-reactive: no serological evidence (repeat in 2–6 weeks if recent exposure/chancre)."); return L; }
        if (!g("trep") && r > 0) { L.push("RPR reactive, treponemal negative: biological false positive likely (pregnancy, autoimmune, infection) — confirm with TPPA."); return L; }
        if (r > 0) L.push("Treponemal + RPR 1:" + r + ": active syphilis (or recently treated) — stage clinically.");
        else L.push(g("tppa") ? "Treponemal +, RPR −, TPPA +: " + (g("treated") ? "past treated syphilis — no treatment." : "possible late latent syphilis — treat (benzathine penicillin weekly × 3).") : "Treponemal +, RPR −: do second treponemal test (TPPA); if negative, likely false-positive screen.");
        if (r > 0 && !g("treated")) L.push(g("pen") && !g("preg") ? "Penicillin allergy (not pregnant): doxycycline 100 mg BD 14 days (28 if late)." : "Benzathine penicillin 2.4 MU IM (single dose early; weekly × 3 if late/unknown)" + (g("preg") && g("pen") ? " — desensitise in pregnancy." : "."));
        if (g("neuro")) L.push("Neuro/ocular/otic symptoms: LP and IV benzylpenicillin 10–14 days.");
        if (g("preg")) L.push("Pregnancy: treat same day; notify neonatal team; treat partner.");
        L.push("Test for HIV and other STIs; partner notification.");
        return L;
      });
    },
    hbecalc(el, U) {
      build(el, U, "Hb HPLC interpretation", [["mcv", "MCV (fL)", "e.g. 66"], ["mch", "MCH (pg)", "e.g. 21"], ["rbc", "RBC (×10¹²/L)", "e.g. 5.8"], ["a2", "HbA2 (%)", "e.g. 5.1"], ["f", "HbF (%)", "e.g. 1.2"], ["var", "Variant % (HbE/HbS) if present", "e.g. 0"], ["ferr", "Ferritin (µg/L)", "e.g. 60"]], [["vs", "Variant is HbS (not HbE)"], ["trans", "Transfused in last 3 months"]], (v, g) => {
        const mcv = v("mcv"), mch = v("mch"), rbc = v("rbc"), a2 = v("a2"), f = v("f"), vr = v("var"), fe = v("ferr"), L = [];
        if (!n(mcv) || mcv < 40 || mcv > 130 || !n(a2) || a2 < 0 || a2 > 60 || (n(mch) && (mch < 10 || mch > 45)) || (n(rbc) && (rbc < 1 || rbc > 9)) || (n(f) && (f < 0 || f > 100)) || (n(vr) && (vr < 0 || vr > 100)) || (n(fe) && (fe < 0 || fe > 10000))) return null;
        if (g("trans")) { L.push("Recent transfusion: HPLC unreliable — repeat after 3 months or use DNA testing."); return L; }
        if (n(rbc)) { const mz = mcv / rbc; L.push("Mentzer index " + mz.toFixed(1) + (mz < 13 ? " (< 13 favours thalassaemia trait)." : " (≥ 13 favours iron deficiency).")); }
        const ironLow = n(fe) && fe < 15;
        if (n(vr) && vr > 0) {
          if (g("vs")) L.push(vr > 80 ? "HbS " + vr + "%: sickle cell disease (HbSS/Sβ0) — haematology." : vr >= 25 ? "HbS " + vr + "%: sickle cell trait." : "Low HbS — consider Sβ+/co-inherited α-thal or transfusion.");
          else L.push(vr >= 60 ? "HbE " + vr + "%: HbE homozygous or HbE/β-thalassaemia (check HbF, clinical severity)." : vr >= 15 ? "HbE " + vr + "%: HbE trait (HbE may co-elute with HbA2)." : "Low-level variant — confirm by second method.");
        }
        if (!(n(vr) && vr >= 15 && !g("vs"))) {
          if (a2 >= 3.5) L.push("HbA2 " + a2 + "%: β-thalassaemia trait" + (a2 < 4 ? " (borderline — confirm, some labs use ≥ 4.0)." : "."));
          else if (ironLow) L.push("HbA2 " + a2 + "% with low ferritin: iron deficiency may mask β-trait — treat iron and repeat HPLC.");
          else if (mcv < 80 || (n(mch) && mch < 27)) L.push("Normal HbA2 with microcytosis and adequate iron: possible α-thalassaemia trait — DNA analysis.");
          else L.push("HbA2 " + a2 + "%: normal.");
        }
        if (n(f) && f > 5) L.push("HbF " + f + "% raised: consider β-thal major/intermedia, HPFH, δβ-thal.");
        L.push("If carrier: test partner; two carriers → 1 in 4 risk — genetic counselling, prenatal diagnosis.");
        return L;
      });
    },
    adrtcalc(el, U) {
      build(el, U, "Cortisol interpretation", [["am", "8–9 am cortisol (nmol/L)", "e.g. 180"], ["peak", "Synacthen 30/60-min peak (nmol/L) if done", "e.g. 420"], ["acth", "ACTH (ng/L) if known", "e.g. 15"]], [["newassay", "Lab uses newer specific assay (Roche Gen II/Abbott/LC-MS)"], ["oest", "On oral oestrogen (COCP/HRT)"], ["steroid", "Recent/current glucocorticoid (any route)"], ["crisis", "Hypotension/shock, vomiting, Na low, K high"], ["taper", "Tapering long-term prednisolone (≤ 5 mg)"]], (v, g) => {
        const a = v("am"), p = v("peak"), c = v("acth"), L = [];
        if (!n(a) || a < 0 || a > 3000 || (n(p) && (p < 0 || p > 3000)) || (n(c) && (c < 0 || c > 5000))) return null;
        if (g("crisis")) L.push("Possible adrenal crisis: give hydrocortisone 100 mg IV now (after drawing cortisol/ACTH); do not wait for results.");
        if (g("taper")) { L.push(a > 300 ? "AM cortisol > 300: HPA axis likely recovered — stop glucocorticoid (sick-day advice for months)." : a >= 150 ? "AM cortisol 150–300: continue physiological dose, retest in weeks or synacthen test." : "AM cortisol < 150: axis not recovered — continue glucocorticoid, retest later."); }
        else L.push(a < 140 ? "AM cortisol " + a + " < 140: adrenal insufficiency likely." : a > 450 ? "AM cortisol " + a + ": AI unlikely." : "AM cortisol " + a + ": indeterminate — do short synacthen test.");
        if (n(p)) { const cut = g("newassay") ? 430 : 500; L.push("Synacthen peak " + p + (p >= cut ? " ≥ " + cut + ": normal response." : " < " + cut + ": adrenal insufficiency (assay cut-off " + cut + ").")); }
        if (n(c) && a < 300) L.push(c > 100 ? "ACTH high: primary AI — renin, adrenal antibodies, mineralocorticoid replacement." : "ACTH low/normal: secondary AI — pituitary assessment/MRI.");
        if (g("oest")) L.push("Oral oestrogen raises CBG → falsely high total cortisol; interpret cautiously or retest off oestrogen (6 weeks).");
        if (g("steroid")) L.push("Exogenous glucocorticoid suppresses axis and may cross-react (prednisolone) — hold hydrocortisone 24 h before testing.");
        return L;
      });
    },
    faecalcalc(el, U) {
      build(el, U, "Faecal test interpretation", [["age", "Age (years)", "e.g. 30"], ["fc", "Faecal calprotectin (µg/g) if done", "e.g. 180"], ["fit", "FIT (µg Hb/g) if done", "e.g. 4"]], [["nsaid", "On NSAIDs/PPI"], ["bleed", "Rectal bleeding"], ["mass", "Abdominal/rectal mass"], ["ida", "Iron-deficiency anaemia"], ["wl", "Weight loss / family history of CRC"], ["abx", "Recent antibiotics with diarrhoea"], ["travel", "Travel/bloody or febrile diarrhoea"]], (v, g) => {
        const a = v("age"), fc = v("fc"), fit = v("fit"), L = [];
        if (!n(a) || a < 0 || a > 110 || (n(fc) && (fc < 0 || fc > 10000)) || (n(fit) && (fit < 0 || fit > 10000))) return null;
        if (g("mass") || g("ida")) L.push("Mass or iron-deficiency anaemia: urgent colorectal referral regardless of FIT.");
        if (n(fit)) L.push(fit >= 10 ? "FIT " + fit + " ≥ 10: urgent (2-week) colorectal cancer pathway." : "FIT " + fit + " < 10: low risk — safety-net; refer if symptoms persist or red flags.");
        if (n(fc)) {
          if (fc < 100) L.push("FC " + fc + " < 100: IBD unlikely — consider IBS (check coeliac serology; FC does not exclude microscopic colitis/bile acid diarrhoea).");
          else if (fc <= 250) L.push("FC " + fc + " (100–250): repeat in 2–6 weeks" + (g("nsaid") ? " after stopping NSAIDs/PPI" : "") + "; refer if still raised.");
          else L.push("FC " + fc + " > 250: refer to gastroenterology / colonoscopy for possible IBD.");
          if (a > 60) L.push("Age > 60: FC less discriminating — consider colonoscopy for new symptoms.");
        }
        if (g("abx")) L.push("Antibiotic-associated diarrhoea: C. difficile toxin/GDH test.");
        if (g("travel")) L.push("Stool culture ± multiplex PCR; ova, cysts, parasites (3 samples).");
        if (g("wl") || (g("bleed") && a >= 50)) L.push("Red flags present: low threshold for colonoscopy.");
        if (!n(fc) && !n(fit)) L.push("Choose test: FIT if cancer concern; FC if age < 40–60 with IBS/IBD question.");
        return L;
      });
    }
  });
})();
