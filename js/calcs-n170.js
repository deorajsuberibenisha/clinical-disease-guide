/* Calculators for batch N-170 (23 Dec 2026): axrcheck, echocalc, udscheck, lymphocheck, pfccheck.
   Sources as named on each page: LITFL/PMC AXR signs (3-6-9 rule); HF EF categories, ASE reporting, E/e' and TAPSE cut-offs (AS thresholds recalled from ACC/AHA);
   PMC6368048 urine drug testing; MSD lymphocytopenia; revised Atlanta / ESGE pancreatic collections. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const V = (el, U) => k => parseFloat(U.$(`[data-k=${k}]`, el).value);
  const G = (el, U) => k => U.$(`[data-k=${k}]`, el).checked;

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    axrcheck(el, U) {
      el.innerHTML = `<h4>Abdominal X-ray findings</h4>
<div class="row">${num("sb", "Widest small bowel loop (cm)", "e.g. 4")}${num("co", "Widest colon (cm, not caecum)", "e.g. 5")}${num("ca", "Caecum (cm)", "e.g. 8")}</div>
<div class="checks">${chk("cut", "Discrete cut-off / collapsed distal bowel")}${chk("bean", "Coffee bean from pelvis")}${chk("cvol", "Dilated caecum in left upper quadrant")}${chk("rig", "Rigler sign / free gas under diaphragm")}${chk("haus", "Loss of haustra, mucosal islands (colitis)")}${chk("pneu", "Pneumatosis / portal venous gas")}${chk("halo", "Round metallic object with double-ring halo")}${chk("child", "Child")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el), v = V(el, U), g = G(el, U);
      const go = () => {
        const sb = v("sb"), co = v("co"), ca = v("ca"), L = [];
        if ([sb, co, ca].some(x => !isNaN(x) && (x < 0 || x > 25))) { out.innerHTML = ul(["Check values."]); return; }
        if (g("rig")) L.push("<b>Pneumoperitoneum — perforation</b>: urgent surgical review (CT if stable).");
        if (g("pneu")) L.push("<b>Pneumatosis/portal venous gas</b>: bowel ischaemia (or NEC in neonates) — urgent surgery.");
        if (g("halo")) L.push("<b>Possible button battery</b>: if oesophageal — emergency endoscopic removal (within 2 h).");
        if (g("bean")) L.push("<b>Sigmoid volvulus</b>: flexible sigmoidoscopic decompression; surgery if ischaemia/peritonitis.");
        if (g("cvol")) L.push("<b>Caecal volvulus</b>: surgery (endoscopic decompression rarely works).");
        const sbD = !isNaN(sb) && sb > 3, coD = !isNaN(co) && co > 6, caD = !isNaN(ca) && ca > 9;
        if (g("haus") && !isNaN(co) && co > 6) L.push("<b>Toxic megacolon</b> (colon &gt; 6 cm with colitis): IV steroids/antibiotics, surgical team.");
        if (sbD) L.push(`Small bowel dilated (${sb} cm &gt; 3 cm) — ${g("cut") ? "<b>small bowel obstruction</b>: drip and suck, CT for cause/strangulation" : "obstruction vs ileus: CT if unclear"}.`);
        if ((coD || caD) && !g("bean") && !g("cvol") && !g("haus")) L.push(`Large bowel dilated${caD ? ` — caecum ${ca} cm &gt; 9 cm: <b>perforation risk</b>` : ""}. ${g("cut") ? "Large bowel obstruction (tumour, stricture) — CT." : "Consider pseudo-obstruction (Ogilvie) — CT to exclude mechanical cause."}`);
        if (!L.length) L.push(isNaN(sb) && isNaN(co) && isNaN(ca) ? "Enter diameters or tick findings." : "No dilatation by 3-6-9 rule; a normal AXR does not exclude obstruction or perforation.");
        if (g("child") && L.length) L.push("Child: consider intussusception (ultrasound) and malrotation/volvulus (urgent contrast study) if bilious vomiting.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    echocalc(el, U) {
      el.innerHTML = `<h4>Echo report summariser</h4>
<div class="row">${num("ef", "LVEF (%)", "e.g. 45")}${num("ee", "E/e′ (average)", "e.g. 12")}${num("tapse", "TAPSE (mm)", "e.g. 18")}${num("pasp", "PASP (mmHg)", "e.g. 30")}${num("lavi", "LA volume index (mL/m²)", "e.g. 30")}${num("avmax", "Aortic valve Vmax (m/s)", "e.g. 2")}${num("ava", "Aortic valve area (cm²)", "e.g. 2.5")}</div>
<div class="checks">${chk("rwma", "Regional wall motion abnormality")}${chk("peri", "Pericardial effusion")}${chk("collapse", "RA/RV collapse")}${chk("hf", "HF symptoms/signs")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el), v = V(el, U), g = G(el, U);
      const go = () => {
        const ef = v("ef"), ee = v("ee"), t = v("tapse"), p = v("pasp"), la = v("lavi"), av = v("avmax"), ava = v("ava"), L = [];
        if ((!isNaN(ef) && (ef < 5 || ef > 90)) || (!isNaN(ee) && (ee < 2 || ee > 50)) || (!isNaN(t) && (t < 3 || t > 40)) || (!isNaN(p) && (p < 10 || p > 150)) || (!isNaN(la) && (la < 5 || la > 150)) || (!isNaN(av) && (av < 0.5 || av > 8)) || (!isNaN(ava) && (ava < 0.2 || ava > 6))) { out.innerHTML = ul(["Check values."]); return; }
        if (!isNaN(ef)) {
          const c = ef <= 30 ? "severely reduced" : ef <= 40 ? "reduced" : ef < 50 ? "mildly reduced" : "normal/preserved";
          L.push(`LVEF ${ef}%: <b>${c}</b>${g("hf") ? (ef <= 40 ? " → HFrEF: four-pillar therapy" : ef < 50 ? " → HFmrEF" : " → assess for HFpEF") : ""}.`);
        }
        if (!isNaN(ee)) L.push(ee > 14 ? `E/e′ ${ee}: <b>raised LV filling pressure</b>.` : ee < 8 ? `E/e′ ${ee}: normal filling pressure.` : `E/e′ ${ee}: indeterminate — use LA size, TR velocity.`);
        if (!isNaN(la) && la > 34) L.push(`LA volume index ${la}: dilated (supports diastolic dysfunction/AF risk).`);
        if (g("hf") && !isNaN(ef) && ef >= 50 && ((!isNaN(ee) && ee > 14) || (!isNaN(la) && la > 34))) L.push("<b>HFpEF likely</b>: diuretics, SGLT2 inhibitor, control BP/AF.");
        if (!isNaN(t)) L.push(t < 17 ? `TAPSE ${t} mm: <b>RV systolic dysfunction</b>.` : `TAPSE ${t} mm: normal RV function.`);
        if (!isNaN(p)) L.push(p > 40 ? `PASP ${p}: <b>pulmonary hypertension likely</b> — find cause (left heart, lung, PE).` : p > 35 ? `PASP ${p}: borderline.` : `PASP ${p}: normal.`);
        if (!isNaN(av) || !isNaN(ava)) {
          const sev = (!isNaN(av) && av >= 4) || (!isNaN(ava) && ava < 1.0) ? "severe" : (!isNaN(av) && av >= 3) || (!isNaN(ava) && ava <= 1.5) ? "moderate" : (!isNaN(av) && av > 2.5) || (!isNaN(ava) && ava < 2.0) ? "mild" : "none";
          if (sev !== "none") L.push(`Aortic stenosis: <b>${sev}</b>${sev === "severe" ? " — refer for valve intervention if symptomatic or LVEF &lt; 50%" : ""}.`);
          if (!isNaN(av) && !isNaN(ava) && av < 4 && ava < 1.0) L.push("Discordant (low-gradient) AS — dobutamine stress echo or CT calcium score.");
        }
        if (g("rwma")) L.push("Regional wall motion abnormality: ischaemia/infarction — coronary assessment.");
        if (g("peri")) L.push(g("collapse") ? "<b>Effusion with chamber collapse: tamponade physiology</b> — urgent drainage." : "Pericardial effusion — size, cause, repeat echo.");
        if (!L.length) L.push("Enter echo values.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    udscheck(el, U) {
      el.innerHTML = `<h4>Urine drug screen — interpretation pitfalls</h4>
<div class="checks">${chk("amp", "Amphetamine positive")}${chk("opi", "Opiate positive")}${chk("opineg", "Opiate negative but opioid toxidrome")}${chk("thc", "Cannabis positive")}${chk("bzd", "Benzodiazepine positive")}${chk("fent", "Fentanyl positive")}${chk("tca", "Tricyclic positive")}${chk("meds", "On trazodone, labetalol, bupropion, quetiapine, sertraline, carbamazepine or efavirenz")}${chk("poppy", "Poppy seeds / pholcodine / codeine cough syrup")}${chk("disp", "Result disputed or has legal/employment consequences")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el), g = G(el, U);
      const go = () => {
        const L = [];
        if (g("opineg")) L.push("<b>Negative opiate screen does not exclude fentanyl, methadone, tramadol, buprenorphine or oxycodone</b> — treat clinically (naloxone).");
        if (g("amp")) L.push(g("meds") ? "Amphetamine positive with cross-reacting medicine (trazodone, labetalol, bupropion) — <b>possible false positive</b>: confirm with GC-MS/LC-MS." : "Amphetamine positive — check pseudoephedrine/decongestants; confirm if unexpected.");
        if (g("opi")) L.push(g("poppy") ? "Opiate positive after poppy seeds/codeine/pholcodine — may be explained; specific morphine/codeine ratio on confirmation." : "Opiate positive (morphine/codeine/heroin) — confirm if unexpected (6-MAM indicates heroin).");
        if (g("fent")) L.push(g("meds") ? "Fentanyl positive while on trazodone/labetalol/haloperidol — <b>high false-positive rate reported</b>; confirm." : "Fentanyl positive — confirm; counsel on overdose risk, provide naloxone.");
        if (g("thc")) L.push("Cannabis positive: may reflect use days–weeks earlier (heavy use); does not indicate current impairment.");
        if (g("bzd")) L.push(g("meds") ? "Benzodiazepine positive on sertraline/efavirenz — possible false positive; confirm." : "Benzodiazepine positive — check prescriptions; some (clonazepam, lorazepam) are missed by some assays.");
        if (g("tca")) L.push(g("meds") ? "TCA positive with carbamazepine/quetiapine — likely cross-reactivity; check ECG and levels." : "TCA positive — ECG (QRS) and clinical assessment.");
        if (g("disp")) L.push("<b>Disputed or consequential result: confirmatory GC-MS or LC-MS/MS required</b>, with chain of custody.");
        if (!L.length) L.push("Tick results and context.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    lymphocheck(el, U) {
      el.innerHTML = `<h4>Lymphopenia assessment</h4>
<div class="row">${num("ly", "Lymphocytes (×10⁹/L)", "e.g. 0.7")}${num("cd4", "CD4 (cells/µL), if known", "e.g. 350")}</div>
<div class="checks">${chk("acute", "Acute infection / sepsis / surgery now")}${chk("ster", "Corticosteroids or immunosuppressants")}${chk("persist", "Persistent on repeat after 4–6 weeks")}${chk("hivpos", "HIV positive")}${chk("hivneg", "HIV test negative")}${chk("b", "Weight loss, sweats or lymphadenopathy")}${chk("oi", "Opportunistic or recurrent infections")}${chk("auto", "Rash, arthritis or other autoimmune features")}${chk("mal", "Malnutrition / alcohol")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el), v = V(el, U), g = G(el, U);
      const go = () => {
        const ly = v("ly"), cd4 = v("cd4"), L = [];
        if ((!isNaN(ly) && (ly < 0 || ly > 100)) || (!isNaN(cd4) && (cd4 < 0 || cd4 > 3000))) { out.innerHTML = ul(["Check values."]); return; }
        if (isNaN(ly)) { out.innerHTML = ul(["Enter lymphocyte count."]); return; }
        if (ly >= 1.0) { out.innerHTML = ul([`Lymphocytes ${ly}: not lymphopenic (≥ 1.0 × 10⁹/L).`]); return; }
        L.push(`Lymphocytes ${ly} × 10⁹/L: <b>${ly < 0.5 ? "severe" : "mild–moderate"} lymphopenia</b>.`);
        if ((g("acute") || g("ster")) && !g("persist")) L.push("Likely transient (infection, stress, steroids) — <b>repeat after recovery</b>.");
        if (!g("hivpos") && !g("hivneg")) L.push("<b>Test for HIV</b> (always).");
        if (g("persist") || g("oi") || g("b")) L.push("Persistent/symptomatic: CD4 and lymphocyte subsets, immunoglobulins, ANA, albumin, CXR/TB tests; imaging ± biopsy if lymphoma suspected.");
        if (g("b")) L.push("B symptoms/nodes: consider lymphoma and TB.");
        if (g("auto")) L.push("Autoimmune features: consider SLE (ANA, dsDNA, complement).");
        if (g("mal")) L.push("Nutritional/alcohol cause: nutritional rehabilitation, zinc.");
        if (!isNaN(cd4)) {
          if (cd4 < 200) L.push(`CD4 ${cd4}: <b>PJP prophylaxis (co-trimoxazole)</b>; ${g("hivneg") ? "HIV negative — consider idiopathic CD4 lymphocytopenia (if ≤ 300 persistent, no other cause)" : "manage HIV per national guideline"}.`);
          else if (cd4 <= 300 && g("hivneg") && g("persist")) L.push(`CD4 ${cd4} persistent, HIV negative: <b>meets idiopathic CD4 lymphocytopenia definition</b> if no other cause — immunology referral.`);
        }
        if (g("oi") && g("hivneg")) L.push("Opportunistic infection without HIV: full immunodeficiency evaluation (immunology).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    pfccheck(el, U) {
      el.innerHTML = `<h4>Pancreatic fluid collection classifier</h4>
<div class="row">${num("wk", "Weeks since pancreatitis onset", "e.g. 5")}${sel("nec", "Necrosis / solid debris on imaging?", [["n", "No — fluid only"], ["y", "Yes"]])}${sel("wall", "Well-defined wall?", [["n", "No"], ["y", "Yes"]])}</div>
<div class="checks">${chk("inf", "Suspected infection (fever, gas, positive culture)")}${chk("of", "Persistent organ failure")}${chk("obs", "Gastric outlet / biliary obstruction")}${chk("pain", "Persistent pain / unable to eat")}${chk("bleed", "Bleeding / Hb drop")}${chk("unst", "Clinically unstable")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el), v = V(el, U), g = G(el, U);
      const go = () => {
        const w = v("wk"), nec = U.$("[data-k=nec]", el).value === "y", wall = U.$("[data-k=wall]", el).value === "y", L = [];
        if (!isNaN(w) && (w < 0 || w > 520)) { out.innerHTML = ul(["Check values."]); return; }
        if (isNaN(w)) { out.innerHTML = ul(["Enter weeks since onset."]); return; }
        const late = w >= 4 && wall;
        const type = late ? (nec ? "walled-off necrosis (WON)" : "pancreatic pseudocyst") : (nec ? "acute necrotic collection (ANC)" : "acute peripancreatic fluid collection (APFC)");
        L.push(`Revised Atlanta: <b>${type}</b>.`);
        if (g("bleed")) L.push("<b>Bleeding: suspect pseudoaneurysm</b> — CT angiography and embolisation.");
        const ind = g("inf") || g("of") || g("obs") || g("pain");
        if (!ind) L.push("No intervention indication: <b>observe</b> (most resolve), regardless of size.");
        else {
          if (g("inf")) L.push("Suspected infection: start antibiotics (e.g. carbapenem).");
          if (late) L.push("Walled off: <b>EUS-guided transmural drainage</b> first; step up to endoscopic necrosectomy / minimally invasive surgery if no improvement.");
          else L.push(g("unst") ? "Not yet walled off but unstable: <b>percutaneous drainage</b> as a bridge; defer necrosectomy until walled off (~4 weeks)." : "Not yet walled off: antibiotics/supportive care and <b>delay drainage</b> until encapsulated (~4 weeks) if possible.");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
