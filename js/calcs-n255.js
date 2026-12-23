/* N-255 calculators: handoacalc, meniscuscalc, beightoncalc, bvcalc, sthcalc. Sources on each page (EULAR 2018, BMJ RapidRec 2017, EDS 2017, CDC 2021, WHO STH). */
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
    handoacalc(el, U) {
      build(el, U, "Hand osteoarthritis", [["age", "Age (years)", "e.g. 62"], ["stiff", "Morning stiffness (minutes)", "e.g. 15"]], [["dip", "DIP/PIP bony swelling (Heberden/Bouchard)"], ["cmc", "Thumb-base pain on pinch"], ["mcp", "MCP or wrist involvement"], ["infl", "Red, hot, soft-tissue swelling / raised CRP"], ["psor", "Psoriasis / nail pitting / dactylitis"], ["fail", "Failed splint, topical NSAID and injection (thumb base)"]], (v, g) => {
        const a = v("age"), s = v("stiff"), L = [];
        if (!n(a) || a < 15 || a > 110 || !n(s) || s < 0 || s > 1440) return null;
        const atyp = g("mcp") || s > 30 || a < 40 || g("psor");
        if (g("mcp")) L.push("MCP/wrist involvement: check ferritin + transferrin saturation (haemochromatosis), CPPD on X-ray, RF/anti-CCP (RA).");
        if (g("psor")) L.push("Psoriatic features: consider psoriatic arthritis (DIP) — rheumatology.");
        if (s > 30 || g("infl")) L.push((s > 30 ? "Stiffness > 30 min" : "Inflammatory signs") + ": exclude inflammatory arthritis; if erosive hand OA, short NSAID/low-dose prednisolone may help.");
        if (g("dip") || g("cmc")) L.push(atyp ? "Features partly consistent with hand OA — complete work-up above." : "Typical hand OA (clinical diagnosis; X-ray not required).");
        L.push("Care: education, hand exercises, joint protection, assistive devices; topical NSAID first; short oral NSAID; intra-articular steroid for painful flares. HCQ/DMARDs not effective.");
        if (g("cmc")) L.push(g("fail") ? "Refractory thumb-base OA: surgical referral (trapeziectomy)." : "Thumb-base orthosis (long-term).");
        return L;
      });
    },
    meniscuscalc(el, U) {
      build(el, U, "Meniscal tear", [["age", "Age (years)", "e.g. 28"], ["weeks", "Weeks since onset", "e.g. 2"]], [["twist", "Twisting injury"], ["locked", "Cannot fully extend (true locking)"], ["acl", "Instability / suspected ACL tear"], ["oa", "Known knee OA / gradual onset"], ["ottawa", "Ottawa knee rule positive (bony tenderness, cannot weight-bear 4 steps, cannot flex 90°, age ≥ 55)"], ["physio", "Completed 3 months exercise therapy"]], (v, g) => {
        const a = v("age"), w = v("weeks"), L = [];
        if (!n(a) || a < 8 || a > 110 || !n(w) || w < 0 || w > 1000) return null;
        if (g("ottawa")) L.push("Ottawa positive: knee X-ray to exclude fracture.");
        if (g("locked")) { L.push("TRUE LOCKED KNEE: likely displaced bucket-handle tear — urgent orthopaedic referral and MRI; arthroscopy within ~2 weeks."); return L; }
        const degen = a >= 40 && (g("oa") || !g("twist"));
        if (degen) L.push(g("physio") ? "Degenerative tear after 3 months exercise: re-evaluate; arthroscopy still rarely helpful — treat as knee OA, consider injection; specialist if mechanical symptoms persist." : "Likely DEGENERATIVE tear: exercise therapy/physiotherapy 3 months, analgesia, weight management. Arthroscopic meniscectomy not recommended.");
        else L.push("Likely TRAUMATIC tear (age " + a + "): MRI; orthopaedic opinion for repair where possible (preserves meniscus)" + (g("acl") ? "; combine with ACL reconstruction." : "."));
        return L;
      });
    },
    beightoncalc(el, U) {
      build(el, U, "Beighton score", [["age", "Age (years)", "e.g. 19"]], [["lf_l", "Left little finger > 90°"], ["lf_r", "Right little finger > 90°"], ["th_l", "Left thumb to forearm"], ["th_r", "Right thumb to forearm"], ["el_l", "Left elbow > 10° hyperextension"], ["el_r", "Right elbow > 10° hyperextension"], ["kn_l", "Left knee > 10° hyperextension"], ["kn_r", "Right knee > 10° hyperextension"], ["palms", "Palms flat on floor, knees straight"], ["sympt", "Chronic pain / subluxations / fatigue"], ["red", "Thin translucent skin, easy bruising, arterial/organ rupture, tall with lens dislocation"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 2 || a > 110) return null;
        const s = ["lf_l", "lf_r", "th_l", "th_r", "el_l", "el_r", "kn_l", "kn_r", "palms"].filter(k => g(k)).length;
        const thr = a < 12 ? 6 : a <= 50 ? 5 : 4;
        const gjh = s >= thr;
        L.push("Beighton " + s + "/9 (threshold ≥ " + thr + " for age " + a + "): " + (gjh ? "generalised joint hypermobility." : "not generalised hypermobility."));
        if (g("red")) L.push("RED FLAGS: exclude vascular EDS (COL3A1) and Marfan (echo, eye exam) — genetics/specialist referral.");
        if (gjh && g("sympt")) L.push("Symptomatic: HSD or hEDS (apply 2017 criteria). Strengthening/proprioceptive physiotherapy, pacing, pain care (avoid opioids), screen for PoTS.");
        else if (gjh) L.push("Asymptomatic hypermobility: reassurance; maintain fitness and strength.");
        return L;
      });
    },
    bvcalc(el, U) {
      build(el, U, "Bacterial vaginosis (Amsel)", [["ph", "Vaginal pH", "e.g. 5.0"], ["eps", "Episodes in past 12 months (incl. this)", "e.g. 1"]], [["disch", "Thin homogeneous grey-white discharge"], ["whiff", "Positive whiff (amine) test"], ["clue", "Clue cells ≥ 20% on microscopy"], ["preg", "Pregnant"], ["proc", "Gynaecological procedure planned (IUD, termination, hysterectomy)"], ["itch", "Itch / soreness / inflammation"]], (v, g) => {
        const ph = v("ph"), e = v("eps"), L = [];
        if (!n(ph) || ph < 3 || ph > 8 || !n(e) || e < 0 || e > 50) return null;
        const am = (g("disch") ? 1 : 0) + (g("whiff") ? 1 : 0) + (g("clue") ? 1 : 0) + (ph > 4.5 ? 1 : 0);
        L.push("Amsel " + am + "/4: " + (am >= 3 ? "bacterial vaginosis." : "BV not confirmed — consider candida, trichomonas, STI."));
        if (g("itch")) L.push("Itch/inflammation is not typical of BV — consider candida or trichomonas co-infection.");
        if (am >= 3) {
          L.push("Metronidazole 500 mg orally twice daily 7 days (or 0.75% gel 5 nights, or clindamycin 2% cream 7 nights)." + (g("preg") ? " Pregnancy: oral metronidazole is appropriate." : ""));
          if (g("proc")) L.push("Treat before the planned procedure.");
          if (e >= 3) L.push("Recurrent BV: after treatment, suppressive metronidazole 0.75% gel twice weekly for 4–6 months; stop douching; consider partner treatment (StepUp 2025, guidance evolving).");
          L.push("No test of cure if symptoms resolve; offer STI/HIV testing.");
        }
        return L;
      });
    },
    sthcalc(el, U) {
      build(el, U, "Soil-transmitted helminths", [["hb", "Haemoglobin (g/L)", "e.g. 95"], ["eos", "Eosinophils (×10⁹/L)", "e.g. 0.9"], ["gest", "Weeks pregnant (0 if not)", "e.g. 0"]], [["hook", "Hookworm ova"], ["asc", "Ascaris ova / worm passed"], ["tri", "Trichuris ova"], ["bil", "Biliary colic / cholangitis / pancreatitis with worm on imaging"], ["obst", "Bowel obstruction"], ["ster", "Steroids or immunosuppression planned"]], (v, g) => {
        const hb = v("hb"), eo = v("eos"), w = v("gest"), L = [];
        if (!n(hb) || hb < 20 || hb > 220 || !n(eo) || eo < 0 || eo > 50 || !n(w) || w < 0 || w > 42) return null;
        if (g("obst") || g("bil")) L.push((g("obst") ? "Bowel obstruction" : "Biliary/pancreatic ascariasis") + ": surgical/ERCP review; anthelmintic once stable.");
        if (w > 0 && w < 13) L.push("First trimester: defer albendazole/mebendazole until 2nd trimester unless severe complication.");
        const dose = g("tri") ? "Albendazole 400 mg daily for 3 days (± ivermectin 200 µg/kg for trichuris)." : "Albendazole 400 mg single dose (or mebendazole 500 mg single dose).";
        if (g("hook") || g("asc") || g("tri")) { if (!(w > 0 && w < 13)) L.push(dose); }
        else L.push("No ova reported: send 3 stool samples (Kato–Katz); consider empirical albendazole in endemic areas with iron deficiency.");
        if (hb < 120) L.push("Hb " + hb + " g/L: treat iron deficiency (oral iron)" + (hb < 70 ? " — severe: assess for transfusion/IV iron." : "."));
        if (eo >= 0.5) L.push("Eosinophilia " + eo + ": consistent with helminths; also exclude strongyloides/schistosoma.");
        if (g("ster")) L.push("Before steroids: strongyloides serology or empirical ivermectin (hyperinfection risk).");
        L.push("Prevention: footwear, latrines, handwashing; periodic deworming in endemic areas.");
        return L;
      });
    }
  });
})();
