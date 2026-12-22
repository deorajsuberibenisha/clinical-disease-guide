/* Calculators for batch N-167 (22 Dec 2026): rplcheck, preconcheck, bariacheck, sihcalc, periopdm.
   Sources as named on each page: ESHRE 2022 RPL; WHO/AAFP preconception; ASMBS/BOMSS bariatric; JBDS steroid hyperglycaemia; CPOC perioperative diabetes.
   Doses marked recalled on the pages are shown as typical starting points only. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    rplcheck(el, U) {
      el.innerHTML = `<h4>Recurrent pregnancy loss — work-up</h4>
<div class="row">${num("n", "Number of losses", "e.g. 2")}${num("age", "Maternal age (years)", "e.g. 32")}</div>
<div class="checks">${chk("aps", "Antiphospholipid antibody positive twice (12 weeks apart)")}${chk("apsone", "Antiphospholipid positive once only")}${chk("thr", "Previous thrombosis / autoimmune disease")}${chk("sept", "Uterine septum / anomaly on scan")}${chk("tsh", "TSH raised / TPO positive")}${chk("dm", "Diabetes poorly controlled")}${chk("second", "Loss after 14 weeks")}${chk("bleed", "Currently pregnant with bleeding")}${chk("smoke", "Smoking / alcohol / BMI ≥ 30")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const n = parseFloat(U.$("[data-k=n]", el).value), age = parseFloat(U.$("[data-k=age]", el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if ((!isNaN(n) && (n < 0 || n > 20)) || (!isNaN(age) && (age < 12 || age > 60))) { out.innerHTML = ul(["Check values."]); return; }
        if (!isNaN(n)) L.push(n >= 2 ? `${n} losses: <b>meets ESHRE RPL definition</b> — investigate.` : "Fewer than 2 losses: sporadic loss — reassure; investigate if risk factors.");
        if (!isNaN(n) && n >= 2) L.push("Tests: lupus anticoagulant, anticardiolipin, anti-β2GPI; TSH + TPO; pelvic ultrasound; pregnancy tissue genetics if available.");
        if (g("aps")) L.push("<b>APS</b>: low-dose aspirin from conception + prophylactic LMWH from positive test; obstetric medicine care.");
        else if (g("apsone")) L.push("Single positive APS test: repeat after 12 weeks before diagnosing.");
        if (g("thr") && !g("aps")) L.push("Thrombosis/autoimmune history: specialist review for APS/SLE.");
        if (g("sept")) L.push("Uterine septum: gynaecology for hysteroscopic assessment.");
        if (g("tsh")) L.push("Thyroid: treat hypothyroidism; levothyroxine per thyroid-pregnancy guidance.");
        if (g("dm")) L.push("Optimise diabetes before next pregnancy (HbA1c &lt; 6.5% if safe).");
        if (g("second")) L.push("Second-trimester loss: assess cervical insufficiency, infection.");
        if (g("bleed")) L.push("Bleeding in pregnancy after prior loss: vaginal progesterone 400 mg twice daily to 16 weeks (PRISM-based).");
        if (g("smoke")) L.push("Lifestyle: stop smoking, avoid alcohol, healthy weight.");
        if (!isNaN(age) && age >= 35) L.push("Age ≥ 35: higher embryonic aneuploidy — counsel.");
        if (!L.length) L.push("Enter details.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    preconcheck(el, U) {
      el.innerHTML = `<h4>Preconception checklist</h4>
<div class="row">${num("bmi", "BMI (kg/m²)", "e.g. 24")}${num("hba1c", "HbA1c (%), if diabetic", "e.g. 7.2")}</div>
<div class="checks">${chk("ntd", "Previous NTD pregnancy / family history")}${chk("dm", "Diabetes")}${chk("epi", "Epilepsy")}${chk("valp", "On valproate")}${chk("acei", "On ACE inhibitor / ARB")}${chk("warf", "On warfarin")}${chk("thy", "Thyroid disease")}${chk("hb", "Sickle cell / thalassaemia (patient or carrier couple)")}${chk("rub", "Rubella non-immune / unknown")}${chk("hep", "Hepatitis B non-immune, at risk")}${chk("smoke", "Smoking / alcohol")}${chk("pe", "Previous pre-eclampsia")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const bmi = parseFloat(U.$("[data-k=bmi]", el).value), a1 = parseFloat(U.$("[data-k=hba1c]", el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if ((!isNaN(bmi) && (bmi < 10 || bmi > 80)) || (!isNaN(a1) && (a1 < 3 || a1 > 20))) { out.innerHTML = ul(["Check values."]); return; }
        const hi = g("ntd") || g("dm") || g("epi") || g("hb") || (!isNaN(bmi) && bmi >= 30);
        L.push(`<b>Folic acid ${hi ? "5 mg" : "400 micrograms"} daily</b> from now (≥ 1–3 months before conception) to 12 weeks.`);
        if (g("dm")) L.push(!isNaN(a1) ? (a1 > 10 ? `HbA1c ${a1}%: <b>avoid pregnancy</b> until improved (high anomaly risk).` : a1 > 6.5 ? `HbA1c ${a1}%: intensify control toward &lt; 6.5% before conception.` : `HbA1c ${a1}%: good — keep, plan with diabetes team.`) : "Diabetes: check HbA1c; switch non-insulin agents (except metformin) to insulin.");
        if (g("valp")) L.push("<b>Valproate</b>: neurology review to switch before conception; continue contraception until changed.");
        else if (g("epi")) L.push("Epilepsy: specialist review; do not stop medicines abruptly.");
        if (g("acei")) L.push("ACE inhibitor/ARB: switch to labetalol/nifedipine.");
        if (g("warf")) L.push("Warfarin: plan switch to LMWH (before 6 weeks).");
        if (g("thy")) L.push("Thyroid: TSH in target; increase levothyroxine dose when pregnant.");
        if (g("hb")) L.push("Haemoglobinopathy: partner testing and genetic counselling.");
        if (g("rub")) L.push("MMR now; avoid pregnancy for 1 month.");
        if (g("hep")) L.push("Hepatitis B vaccination course.");
        if (g("smoke")) L.push("Stop smoking and alcohol.");
        if (g("pe")) L.push("Previous pre-eclampsia: aspirin from 12 weeks in next pregnancy.");
        if (!isNaN(bmi)) L.push(bmi >= 30 ? `BMI ${bmi}: weight loss before conception; 5 mg folic acid; GDM screening.` : bmi < 18.5 ? `BMI ${bmi}: nutrition support; screen for anaemia.` : `BMI ${bmi}: healthy.`);
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    bariacheck(el, U) {
      el.innerHTML = `<h4>After bariatric surgery — supplements and red flags</h4>
<div class="row">${sel("op", "Operation", [["sg", "Sleeve gastrectomy"], ["rygb", "Gastric bypass (RYGB / OAGB)"], ["band", "Gastric band"]])}${num("mo", "Months since surgery", "e.g. 18")}</div>
<div class="checks">${chk("vom", "Persistent vomiting / poor intake")}${chk("conf", "Confusion, unsteady gait, eye movement problems")}${chk("pain", "Colicky abdominal pain")}${chk("dump", "Symptoms 30 min after sweet food")}${chk("hypo", "Shaky/sweaty 1–3 h after meals")}${chk("mens", "Menstruating woman")}${chk("preg", "Planning pregnancy")}${chk("nsaid", "Taking NSAIDs / smoking")}${chk("dm", "On diabetes medicines")}${chk("stop", "Stopped supplements")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const op = U.$("[data-k=op]", el).value, mo = parseFloat(U.$("[data-k=mo]", el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (!isNaN(mo) && (mo < 0 || mo > 600)) { out.innerHTML = ul(["Check values."]); return; }
        if (g("conf") || (g("vom") && !isNaN(mo) && mo < 6) || (g("vom") && g("conf"))) L.push("<b>Thiamine deficiency risk — give IV thiamine now</b>, before any glucose.");
        else if (g("vom")) L.push("Persistent vomiting: oral/IV thiamine, assess for stricture/band slip — surgical review.");
        if (g("pain")) L.push(op === "rygb" ? "<b>Colicky pain after bypass: internal hernia until proven otherwise — urgent surgical CT.</b>" : "Abdominal pain: consider ulcer, gallstones, band problems — surgical review.");
        if (g("dump")) L.push("Early dumping: small frequent meals, protein, avoid simple sugars, liquids 30 min apart from solids.");
        if (g("hypo")) L.push("Late dumping/post-bariatric hypoglycaemia: low-GI diet; check glucose during symptoms; specialist if persistent.");
        L.push(`Lifelong: complete multivitamin + minerals${op === "band" ? "" : " (no gummies)"}, B12 (IM 3-monthly or high-dose oral)${op === "band" ? " if low" : ""}, calcium citrate + vitamin D${g("mens") ? ", iron 45–60 mg elemental daily" : ", iron as needed"}.`);
        if (g("stop")) L.push("Restart supplements; check FBC, ferritin, B12, folate, calcium, vitamin D, PTH now.");
        else L.push(`Bloods: ${!isNaN(mo) && mo < 12 ? "at 3, 6 and 12 months" : "yearly"} — FBC, ferritin, B12, folate, Ca, vit D, PTH, renal/liver.`);
        if (g("preg")) L.push(!isNaN(mo) && mo < 12 ? "Delay pregnancy until 12–18 months after surgery; effective contraception (oral pill may be less reliable after bypass)." : "Pregnancy: micronutrient check each trimester; avoid oral glucose tolerance test after bypass.");
        if (g("nsaid")) L.push("Avoid NSAIDs and smoking (marginal ulcer).");
        if (g("dm")) L.push("Reduce/stop insulin and sulfonylureas as glucose falls — hypoglycaemia risk.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    sihcalc(el, U) {
      el.innerHTML = `<h4>Steroid-induced hyperglycaemia — starting plan</h4>
<div class="row">${num("pred", "Prednisolone-equivalent dose (mg/day)", "e.g. 40")}${num("wt", "Weight (kg)", "e.g. 70")}${num("glu", "Highest afternoon/evening glucose (mmol/L)", "e.g. 15")}${sel("ster", "Steroid", [["p", "Prednisolone once daily (morning)"], ["d", "Dexamethasone / twice-daily steroid"]])}</div>
<div class="checks">${chk("t1", "Type 1 diabetes")}${chk("ins", "Already on basal-bolus insulin")}${chk("su", "Already on sulfonylurea")}${chk("ckd", "eGFR &lt; 30 / elderly frail")}${chk("eol", "End of life care")}${chk("taper", "Steroid being reduced")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const p = v("pred"), wt = v("wt"), gl = v("glu"), dex = U.$("[data-k=ster]", el).value === "d", L = [];
        if ((!isNaN(p) && (p < 0 || p > 1000)) || (!isNaN(wt) && (wt < 25 || wt > 250)) || (!isNaN(gl) && (gl < 1 || gl > 60))) { out.innerHTML = ul(["Check values."]); return; }
        if (isNaN(gl)) { out.innerHTML = ul(["Enter afternoon/evening glucose."]); return; }
        const tgt = g("eol") ? "6–15" : "6–10 (6–12 acceptable)";
        L.push(`Target ${tgt} mmol/L.`);
        if (g("t1")) L.push("Type 1: never stop basal; increase insulin doses; check ketones if glucose &gt; 14.");
        if (gl > 20 || g("t1") && gl > 14) L.push("Check ketones and for HHS/DKA if unwell.");
        if (g("taper")) { L.push("<b>Steroid reducing: reduce NPH/sulfonylurea in proportion</b> to avoid hypoglycaemia; stop when steroid stops (check glucose)."); out.innerHTML = ul(L); return; }
        if (gl <= 12 && !g("t1")) { L.push("Glucose ≤ 12: continue monitoring daily before lunch/evening meal."); out.innerHTML = ul(L); return; }
        if (g("ins")) L.push("On basal-bolus: increase daytime doses ~20–40% (more if prednisolone &gt; 30 mg); titrate daily.");
        else if (g("su") || (!g("t1") && gl <= 16 && !g("ckd") && !dex)) L.push(`Morning gliclazide ${g("su") ? "— titrate to max 240 mg morning" : "40 mg, titrate daily by 40 mg to max 240 mg"} (hypoglycaemia risk in CKD/elderly).`);
        if (!g("ins") && (gl > 16 || g("ckd") || dex || g("t1") || g("su"))) {
          let nph = 10;
          if (!isNaN(p) && !isNaN(wt)) nph = Math.min(Math.round(0.1 * wt * p / 10), Math.round(0.4 * wt));
          if (g("ckd")) nph = Math.round(nph * 0.75);
          nph = Math.max(nph, 4);
          L.push(`<b>NPH insulin ${nph} units ${dex ? "morning (consider split twice daily for dexamethasone)" : "in the morning"}</b>; increase 10–20% daily until target.`);
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    periopdm(el, U) {
      el.innerHTML = `<h4>Diabetes and surgery — medicine plan</h4>
<div class="row">${num("a1", "HbA1c (mmol/mol)", "e.g. 60")}${sel("fast", "Expected missed meals", [["1", "One"], ["2", "More than one"]])}${sel("urg", "Surgery", [["e", "Elective"], ["m", "Emergency"]])}</div>
<div class="checks">${chk("t1", "Type 1 diabetes")}${chk("met", "Metformin")}${chk("su", "Sulfonylurea")}${chk("sglt", "SGLT2 inhibitor")}${chk("glp", "GLP-1 agonist")}${chk("basal", "Long-acting basal insulin")}${chk("mix", "Premixed insulin")}${chk("short", "Mealtime short-acting insulin")}${chk("aki", "AKI / contrast planned")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const a1 = parseFloat(U.$("[data-k=a1]", el).value), many = U.$("[data-k=fast]", el).value === "2", emerg = U.$("[data-k=urg]", el).value === "m", g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (!isNaN(a1) && (a1 < 20 || a1 > 200)) { out.innerHTML = ul(["Check values."]); return; }
        if (!isNaN(a1) && !emerg) L.push(a1 >= 69 ? `HbA1c ${a1}: above 69 — <b>optimise before elective surgery</b> if safe to delay.` : `HbA1c ${a1}: acceptable for elective surgery.`);
        if (emerg) L.push("Emergency: check glucose, ketones and gas; treat DKA before theatre where possible.");
        const vriii = many || emerg || (g("t1") && !g("basal")) || (!isNaN(a1) && a1 >= 69);
        if (vriii) L.push("<b>VRIII</b> with glucose-containing fluid + KCl; hourly glucose; continue basal insulin.");
        if (g("sglt")) L.push("SGLT2 inhibitor: stop 2–3 days before (day before for minor); restart when eating and drinking; check ketones.");
        if (g("met")) L.push(many || g("aki") ? "Metformin: omit on day of surgery (more than one meal missed or AKI/contrast)." : "Metformin: take as usual (only one meal missed).");
        if (g("su")) L.push("Sulfonylurea: omit on day of surgery while fasting.");
        if (g("glp")) L.push("GLP-1 agonist: usually continue; flag to anaesthetist (delayed gastric emptying).");
        if (g("basal")) L.push("Basal insulin: reduce ~20% evening before and/or morning of surgery — never stop in type 1.");
        if (g("mix")) L.push("Premixed insulin: halve morning dose " + (vriii ? "(and start VRIII)" : "") + ".");
        if (g("short")) L.push("Short-acting insulin: omit doses for missed meals.");
        L.push("First on list; glucose 6–12 mmol/L; treat &lt; 4 promptly; restart usual regimen when eating.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
