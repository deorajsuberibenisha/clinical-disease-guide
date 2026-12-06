/* Calculators for batch N-53 (6 Dec 2026): penilestage, vulvastage, analstage, jecheck, rubellapreg.
   Every threshold and dose comes from the sources named on the matching page (Merck, NCI PDQ, AJCC 8th / FIGO 2021 as given in
   NCI PDQ, WHO, CDC, Bhutan STG 2024). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };
  const r0 = x => Math.round(x);

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    penilestage(el, U) {
      el.innerHTML = `<h4>Penile cancer: AJCC 8th stage group and approach</h4>
<div class="row">${sel("t", "Primary tumour (T)", [["Tis", "Tis — carcinoma in situ (PeIN)"], ["Ta", "Ta — non-invasive verrucous"], ["T1a", "T1a — lamina propria, no LVI/PNI, not high grade"], ["T1b", "T1b — lamina propria with LVI/PNI or high grade"], ["T2", "T2 — corpus spongiosum"], ["T3", "T3 — corpora cavernosa"], ["T4", "T4 — adjacent structures (scrotum, prostate, pubic bone)"]])}
${sel("n", "Clinical nodes (cN)", [["0", "cN0 — no palpable inguinal nodes"], ["1", "cN1 — one mobile unilateral node"], ["2", "cN2 — ≥ 2 unilateral or bilateral mobile nodes"], ["3", "cN3 — fixed inguinal mass or pelvic nodes"]])}
${sel("m", "Distant spread (M)", [["0", "M0"], ["1", "M1 — distant metastasis"]])}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value;
        const t = v("t"), n = +v("n"), m = +v("m");
        let st;
        if (m === 1 || n === 3 || t === "T4") st = "IV";
        else if (n === 2) st = "IIIB";
        else if (n === 1) st = "IIIA";
        else if (t === "Tis") st = "0is";
        else if (t === "Ta") st = "0a";
        else if (t === "T1a") st = "I";
        else if (t === "T1b" || t === "T2") st = "IIA";
        else st = "IIB";
        const L = [`<b>Stage ${st}</b> (AJCC 8th).`];
        const tx = {
          "0is": "Penis-sparing: excision or Mohs, topical fluorouracil, imiquimod 5%, laser or cryotherapy (NCI); circumcision for foreskin lesions (Merck).",
          "0a": "Penis-sparing local treatment as for stage 0 (NCI).",
          "I": "Wide local excision with circumcision for foreskin lesions; glans tumours — partial penectomy, radiotherapy or microscopically controlled surgery (NCI).",
          "IIA": "Partial or total penectomy; partial if margins allow urination and sexual function (Merck; NCI).",
          "IIB": "Partial or total penectomy (Merck; NCI).",
          "IIIA": "Penectomy + bilateral ilioinguinal lymphadenectomy (Merck; NCI).",
          "IIIB": "Penectomy + bilateral ilioinguinal lymphadenectomy; chemotherapy before lymphadenectomy if nodes are bulky or bilateral (Merck).",
          "IV": "Usually palliative — surgery, radiotherapy, chemotherapy in trials (NCI). Bulky/pelvic nodes: chemotherapy first, e.g. cisplatin 100 mg/m² + infusional fluorouracil (NCI)."
        };
        L.push(tx[st]);
        if (n === 0 && (t === "T2" || t === "T3")) L.push("cN0 with T2–T3: dynamic sentinel node biopsy (NCI).");
        if (n === 0 && t === "T1b") L.push("High-grade tumour: bilateral ilioinguinal lymphadenectomy is advised for high grade or corporal invasion (Merck) — discuss node staging with the specialist team.");
        if (n >= 1 && n <= 2) L.push("Palpable nodes may be inflammatory (Merck): if they persist ≥ 3 weeks after treating the infected primary and antibiotics → bilateral inguinal dissection (NCI).");
        L.push(/^0|^I$|^IIA$|^IIB$/.test(st) ? "Stages 0–II are highly curable (NCI)." : "Curability falls sharply in stages III–IV; node status predicts survival (NCI; Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    vulvastage(el, U) {
      el.innerHTML = `<h4>Vulval cancer: FIGO 2021 stage, 5-year survival and nodes</h4>
<div class="row">${num("sz", "Largest tumour size (cm)", "e.g. 2.5")}${num("dp", "Depth of stromal invasion (mm)", "e.g. 3")}</div>
<div class="row">${sel("ext", "Local extension", [["0", "Confined to vulva/perineum"], ["1", "Lower third of urethra, vagina or anus"], ["2", "Upper urethra/vagina, bladder or rectal mucosa"], ["3", "Fixed to pelvic bone"]])}
${sel("nd", "Regional node status", [["0", "No node metastasis / not known"], ["1", "Node metastasis ≤ 5 mm"], ["2", "Node metastasis > 5 mm"], ["3", "Extracapsular spread"], ["4", "Fixed or ulcerated nodes"]])}</div>
<div class="checks" style="margin-top:8px">${chk("m1", "Distant metastasis")}${chk("mid", "Midline tumour (≤ 2 cm from midline)")}${chk("multi", "Multifocal tumour")}${chk("gs", "Groin nodes clinically suspicious")}</div>
<div class="row">${sel("sln", "Sentinel node result", [["", "Not done yet"], ["neg", "Negative"], ["mic", "Micrometastasis ≤ 2 mm"], ["mac", "Macrometastasis > 2 mm"]])}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, v = k => U.$(`[data-k=${k}]`, el).value;
        const sz = numv(el, U, "sz"), dp = numv(el, U, "dp"), ext = +v("ext"), nd = +v("nd"), sln = v("sln");
        if (sz === null || dp === null) { out.innerHTML = ul(["Enter the tumour size (cm) and depth of invasion (mm)."]); return; }
        if (isNaN(sz) || sz <= 0 || sz > 30) { out.innerHTML = ul(["Enter a tumour size between 0.1 and 30 cm."]); return; }
        if (isNaN(dp) || dp < 0 || dp > 50) { out.innerHTML = ul(["Enter a depth between 0 and 50 mm."]); return; }
        let st;
        if (g("m1")) st = "IVB";
        else if (ext === 3 || nd === 4) st = "IVA";
        else if (nd === 3) st = "IIIC";
        else if (nd === 2) st = "IIIB";
        else if (ext === 2 || nd === 1) st = "IIIA";
        else if (ext === 1) st = "II";
        else if (sz > 2 || dp > 1) st = "IB";
        else st = "IA";
        const surv = { I: "> 90%", II: "80%", III: "50–60%", IV: "15%" }[st.replace(/[ABC]$/, "")];
        const L = [`<b>FIGO stage ${st}</b>. Merck 5-year survival for stage ${st.replace(/[ABC]$/, "")}: <b>${surv}</b>.`];
        if (st === "IA") L.push("Stage IA (≤ 2 cm and invasion ≤ 1 mm): wide local excision; no node dissection needed (Merck).");
        else if (st === "IB" || st === "II") {
          L.push("Radical local excision plus groin node assessment (Merck; NCI).");
          if (g("gs")) L.push("Groins clinically suspicious: no sentinel node mapping — assess nodes (imaging, biopsy) and plan inguinofemoral lymphadenectomy (Merck).");
          else if (sz < 4 && !g("multi")) {
            L.push(!g("mid") && sz <= 2 ? "Lateral tumour ≤ 2 cm: <b>unilateral</b> sentinel node biopsy (Merck)." : "Midline or > 2 cm: <b>bilateral</b> sentinel node biopsy (Merck).");
            if (sln === "neg") L.push("SLN negative: observe — groin recurrence about 2–3% (NCI).");
            else if (sln === "mic") L.push("SLN micrometastasis ≤ 2 mm: groin radiotherapy 50 Gy (Merck).");
            else if (sln === "mac") L.push("SLN macrometastasis > 2 mm: inguinofemoral lymphadenectomy (Merck).");
            else L.push("Choose the sentinel node result when available.");
          } else L.push("Tumour ≥ 4 cm or multifocal: sentinel node series included unifocal tumours < 4 cm only (NCI) — inguinofemoral lymphadenectomy.");
        } else if (st.startsWith("III")) L.push("Stage III: chemoradiation with cisplatin ± fluorouracil (Merck); multidisciplinary planning.");
        else L.push("Stage IV: exenteration, radiation or systemic chemotherapy — multidisciplinary, often palliative (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    analstage(el, U) {
      el.innerHTML = `<h4>Anal cancer: AJCC stage and treatment pathway</h4>
<div class="row">${num("sz", "Tumour size (cm)", "e.g. 3")}${num("bsa", "Body surface area (m²) — optional", "e.g. 1.7")}</div>
<div class="row">${sel("n", "Regional nodes", [["0", "N0 — none"], ["1", "N1 — inguinal, mesorectal or iliac nodes"]])}${sel("m", "Distant spread", [["0", "M0"], ["1", "M1"]])}</div>
<div class="checks" style="margin-top:8px">${chk("t4", "Invades adjacent organs (vagina, urethra, bladder) — T4")}${chk("peri", "Small perianal tumour, sphincter not involved")}${chk("hiv", "HIV with CD4 < 200")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, v = k => +U.$(`[data-k=${k}]`, el).value;
        const sz = numv(el, U, "sz"), bsa = numv(el, U, "bsa"), n = v("n"), m = v("m");
        if (sz === null && !g("t4")) { out.innerHTML = ul(["Enter the tumour size in cm (or tick T4)."]); return; }
        if (sz !== null && (isNaN(sz) || sz <= 0 || sz > 25)) { out.innerHTML = ul(["Enter a tumour size between 0.1 and 25 cm."]); return; }
        const T = g("t4") ? 4 : sz <= 2 ? 1 : sz <= 5 ? 2 : 3;
        let st;
        if (m === 1) st = "IV";
        else if (n === 1) st = T <= 2 ? "IIIA" : "IIIC";
        else st = T === 1 ? "I" : T === 2 ? "IIA" : T === 3 ? "IIB" : "IIIB";
        const L = [`T${T} N${n} M${m} → <b>stage ${st}</b> (AJCC 8th, NCI).`];
        if (st === "IV") L.push("Metastatic: carboplatin + weekly paclitaxel (InterAACT: median survival 20 vs 12.3 months); nivolumab or pembrolizumab responses 24% and 17% (NCI).");
        else {
          if (g("peri") && T === 1 && n === 0) L.push("Small perianal tumour not involving the sphincter: local excision is an option (NCI).");
          L.push("Definitive chemoradiation: radiotherapy 45 Gy in 20–25 fractions with fluorouracil + mitomycin (ACT I, NCI). Alternatives: capecitabine + mitomycin, or fluorouracil + cisplatin (NCI).");
          if (bsa === null) L.push("Enter body surface area to see ACT I doses.");
          else if (isNaN(bsa) || bsa < 0.5 || bsa > 3) L.push("Enter a body surface area between 0.5 and 3 m².");
          else L.push(`ACT I doses for ${bsa} m²: fluorouracil 750 mg/m²/day = <b>${r0(750 * bsa)} mg/day × 5 days</b> (or 1,000 mg/m²/day = <b>${r0(1000 * bsa)} mg/day × 4 days</b>) in the first and last weeks; mitomycin 12 mg/m² = <b>${Math.round(12 * bsa * 10) / 10} mg</b> on day 1 (NCI). Oncology team confirms.`);
          if (g("hiv")) L.push("HIV with CD4 < 200: more toxicity; mitomycin may need adjustment (NCI).");
          L.push("Judge complete response after 26 weeks — tumours keep shrinking for up to 6 months (NCI; Merck). Persistent or recurrent cancer → abdominoperineal resection.");
          L.push(n === 0 && T <= 2 ? "5-year survival > 85% for early, node-negative disease (NCI)." : n === 1 && T <= 3 ? "Node-positive without organ invasion: 5-year survival > 50% (NCI)." : "Locally advanced disease: discuss outlook with the oncology team.");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    jecheck(el, U) {
      el.innerHTML = `<h4>Japanese encephalitis check (Bhutan STG + CDC)</h4>
<div class="checks">${chk("fev", "Fever")}${chk("ams", "Altered sensorium, coma or abnormal behaviour")}${chk("sz", "Seizures")}${chk("foc", "Focal weakness, hemiparesis or flaccid paralysis")}${chk("park", "Parkinsonian features (mask face, tremor, rigidity)")}${chk("area", "Lives in or visited rural lowland / southern district / rice and pig farming area")}${chk("mon", "Monsoon season (India May–Nov; Nepal Terai Jun–Oct)")}</div>
<div class="row">${num("d", "Days since illness began", "e.g. 3")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const d = numv(el, U, "d");
        const neuro = ["ams", "sz", "foc", "park"].filter(g).length;
        const L = [];
        if (!g("fev") && neuro === 0) { out.innerHTML = ul(["Tick the patient's features to begin."]); return; }
        if (g("fev") && neuro > 0) L.push(`<b>Fever with ${neuro} neurological feature${neuro > 1 ? "s" : ""}</b> — encephalitis picture (STG signs).${g("area") || g("mon") ? " Exposure setting fits JE — treat as possible JE." : " Ask about rural lowland, pig farming and season."}`);
        else if (neuro > 0) L.push("Neurological signs without fever — JE less likely; look for other causes, but fever may have been missed.");
        else L.push("Fever only so far: JE starts with fever, headache and vomiting (STG) — watch for confusion, seizures or weakness and review promptly.");
        if (d === null) L.push("Enter days since onset to see sample timing.");
        else if (isNaN(d) || d < 0 || d > 60) L.push("Enter days between 0 and 60.");
        else {
          L.push("Send CSF (preferred) and serum for JE IgM-capture ELISA (CDC).");
          if (d < 4) L.push(`Day ${d}: CSF IgM may still be negative (before day 4) and serum before day 7–8 — repeat if negative (CDC).`);
          else if (d < 8) L.push(`Day ${d}: CSF IgM usually detectable; serum may still be negative before day 7–8 — repeat serum if negative (CDC).`);
          else L.push(`Day ${d}: IgM should be detectable in CSF and serum; PRNT confirms if dengue cross-reaction is possible (CDC).`);
        }
        if (neuro > 0) {
          L.push("Now: ABC, treat seizures early, treat raised ICP early, antibiotics until bacterial infection excluded, malaria test; check sodium (STG; CDC).");
          L.push("<b>Refer</b> to a hospital with ICU care (STG). Notify the district health office.");
        }
        L.push("No antiviral exists — supportive care (WHO). JE vaccine is not in Bhutan's schedule.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    rubellapreg(el, U) {
      el.innerHTML = `<h4>Rubella in pregnancy: risk and next steps</h4>
<div class="row">${num("wk", "Weeks of pregnancy at exposure or rash", "e.g. 10")}
${sel("im", "Immunity before this event", [["unk", "Unknown"], ["vac2", "2 documented MMR/MR doses"], ["igg", "Rubella IgG positive before this pregnancy"], ["non", "Known non-immune"]])}</div>
<div class="row">${sel("ev", "Event", [["exp", "Contact with rubella, no symptoms"], ["rash", "Rash illness now"]])}
${sel("res", "Test results so far", [["none", "Not tested yet"], ["iggpos", "IgG positive, IgM negative"], ["igmpos", "IgM positive"], ["pcr", "RT-PCR positive"], ["neg", "IgG and IgM negative"]])}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value;
        const wk = numv(el, U, "wk"), im = v("im"), ev = v("ev"), res = v("res");
        if (wk === null) { out.innerHTML = ul(["Enter weeks of pregnancy."]); return; }
        if (isNaN(wk) || wk < 0 || wk > 42) { out.innerHTML = ul(["Enter weeks between 0 and 42."]); return; }
        const L = [];
        const confirmed = res === "pcr" || res === "igmpos";
        if (res === "pcr") L.push("<b>RT-PCR positive: rubella infection confirmed.</b>");
        else if (res === "igmpos") L.push("<b>IgM positive</b>: suggests recent infection, but false positives occur — confirm (e.g. paired IgG, RT-PCR) with the laboratory and specialist (CDC).");
        else if (res === "iggpos" && ev === "exp") L.push("IgG positive, IgM negative after a contact: indicates immunity — reassure; routine antenatal care (CDC).");
        else if (res === "iggpos") L.push("IgG positive, IgM negative during a rash: does not fully exclude recent infection — repeat serology and RT-PCR with specialist advice.");
        else if (res === "neg") L.push(ev === "exp" ? "Non-immune: repeat serology to look for infection (CDC); avoid further contact; MMR after delivery (CDC)." : "Negative tests during a rash: may be early — repeat serology and do RT-PCR.");
        else L.push(`Test today: rubella IgG and IgM${ev === "rash" ? " plus throat/nasal swab RT-PCR" : ""} (CDC; STG).`);
        if (!confirmed && (im === "vac2" || im === "igg") && res === "none") L.push("Documented prior immunity makes infection unlikely, but test anyway because she is pregnant.");
        if (confirmed || res === "none" || res === "neg") {
          if (wk < 12) L.push(`<b>${wk} weeks: highest-risk period</b> — damage to the baby is greatest in the first 12 weeks (CDC); infection early in pregnancy passes to the fetus in up to 90% (WHO).`);
          else L.push(`${wk} weeks: beyond the highest-risk first 12 weeks (CDC) — the sources read give no exact risk figure for later weeks; get specialist counselling.`);
        }
        if (confirmed) L.push("Refer to obstetrics for counselling; notify rubella; plan newborn CRS testing — eyes, hearing, heart, IgM/RT-PCR (Merck).");
        L.push("Isolate a woman with rubella for 7 days after rash onset (CDC). Immune globulin is not routinely recommended (Merck). MMR is contraindicated in pregnancy — vaccinate non-immune women after delivery (CDC).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
