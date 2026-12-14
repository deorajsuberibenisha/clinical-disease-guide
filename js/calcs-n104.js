/* Calculators for batch N-104 (14 Dec 2026): pestox, tobquit, nsipep, fasdcheck, vvchild.
   Sources as named on each page: Merck organophosphate/carbamate poisoning (Apr 2025) and specific poisons table; Bhutan STG 1.4.3
   cholinergic toxidrome and 1.4.16 rodenticides; Merck smoking cessation (5 A's, NRT, varenicline, bupropion); Merck HIV (PEP, US PHS
   2025); Merck fetal alcohol syndrome; Merck vaginitis in children. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    pestox(el, U) {
      el.innerHTML = `<h4>Pesticide or rat-poison ingestion: identify and treat (Merck; Bhutan STG)</h4>
<div class="row">${sel("ag", "Product (ask for the bottle/packet)", [["op", "Organophosphate / carbamate insecticide"], ["pq", "Paraquat (weed killer)"], ["alp", "Aluminium/zinc phosphide (rat or grain tablets)"], ["sw", "Anticoagulant rat poison (bromadiolone, brodifacoum)"], ["py", "Pyrethroid (cypermethrin, mosquito coil/liquid)"], ["unk", "Unknown"]])}${num("wt", "Weight (kg)", "e.g. 55")}${num("hrs", "Hours since ingestion", "e.g. 2")}</div>
<div class="checks">${chk("sec", "Wet chest, drooling, sweating, vomiting, diarrhoea")}${chk("pin", "Pinpoint pupils")}${chk("brady", "Heart rate < 60")}${chk("fasc", "Fasciculations or weakness")}${chk("resp", "Breathing difficulty / SpO₂ < 92%")}${chk("bp", "Systolic BP < 90")}${chk("bleed", "Bleeding or INR raised")}${chk("burn", "Mouth/throat burns")}${chk("sz", "Seizures")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const wt = parseFloat(v("wt")), hrs = parseFloat(v("hrs")), ag = v("ag");
        if ((v("wt") !== "" && !(wt >= 2 && wt <= 200)) || (v("hrs") !== "" && !(hrs >= 0 && hrs <= 500))) { out.innerHTML = ul(["Check values: weight 2–200 kg, hours 0–500."]); return; }
        const child = wt > 0 && wt < 40;
        L.push("ABC first; remove contaminated clothes and wash skin (staff wear gloves); intentional ingestion → suicide risk assessment after stabilisation (Bhutan STG; Merck).");
        const chol = ["sec", "pin", "brady", "fasc"].filter(g).length;
        if (ag === "op" || ag === "unk" && chol >= 2) {
          L.push(`<b>Cholinergic toxidrome</b> (${chol}/4 features). <b>Atropine</b> ${child ? "0.02–0.05 mg/kg IV" : "2–5 mg IV"} now, <b>double the dose every 5 min</b> until the chest is clear, HR > 80 and SBP > 80 — the end-point is dry lungs, not pupil size; then infusion (Bhutan STG; Merck; doubling regimen expert).`);
          L.push(`<b>Pralidoxime</b> for weakness/fasciculations (organophosphates): ${child ? "20–50 mg/kg IV bolus, then 10–20 mg/kg/h" : "1–2 g IV over 15–30 min, then 0.5–1 g/h"} (Bhutan STG). Diazepam for seizures (Merck).`);
          L.push("Watch 3–5 days for the <b>intermediate syndrome</b> (neck flexion, cranial nerve and respiratory weakness at 1–3 days) — measure neck flexion strength and breathing; ventilate early (Merck).");
        }
        if (ag === "pq") L.push("<b>Paraquat</b>: highly lethal, no antidote. Activated charcoal (or Fuller's earth) early; <b>avoid oxygen unless SpO₂ < 88–90%</b> (worsens lung fibrosis); fluids, monitor kidneys and liver; refer; discuss prognosis with family (Merck; SpO₂ target expert).");
        if (ag === "alp") L.push("<b>Phosphide</b>: releases phosphine — no antidote, very high mortality. Do not induce vomiting; staff avoid gas; treat shock with fluids, inotropes and bicarbonate for acidosis, correct magnesium/potassium; ECG monitoring; early ICU referral; intralipid/insulin rescue only case reports (Merck table; expert).");
        if (ag === "sw") L.push(`<b>Anticoagulant rat poison</b>: INR at 24–48 h; if bleeding or INR raised give vitamin K₁ ${child ? "0.3 mg/kg (max 10 mg)" : "10 mg"} IV/oral and FFP/whole blood; superwarfarins need weeks of oral vitamin K (Bhutan STG; Merck).`);
        if (ag === "py") L.push("Pyrethroid: usually mild — supportive care; aspiration of solvent is the main danger (expert).");
        if (hrs >= 0 && hrs <= 1 && ag !== "alp" && !g("burn")) L.push("Within 1 h and airway protected: one dose of activated charcoal 1 g/kg (max 50 g) (expert).");
        if (g("resp")) L.push("Respiratory failure → intubate and ventilate; avoid suxamethonium in OP poisoning (expert).");
        if (g("bleed") && ag !== "sw") L.push("Bleeding — check INR; consider anticoagulant rodenticide (Bhutan STG).");
        if (g("bp")) L.push("Shock: IV fluids, vasopressors; phosphide likely if no cholinergic signs (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    tobquit(el, U) {
      el.innerHTML = `<h4>Tobacco: dependence and quit plan (Merck 5 A's)</h4>
<div class="row">${sel("type", "Main product", [["cig", "Cigarettes / bidi"], ["chew", "Chewing tobacco / khaini / baba / gutkha"], ["both", "Both"]])}${num("cpd", "Cigarettes per day (or chews per day)", "e.g. 15")}${sel("ttf", "Time to first use after waking", [["5", "Within 5 minutes"], ["30", "6–30 minutes"], ["60", "31–60 minutes"], ["61", "After 60 minutes"]])}</div>
<div class="checks">${chk("ready", "Ready to set a quit date within 2 weeks")}${chk("preg", "Pregnant or breastfeeding")}${chk("cvd", "Heart attack or stroke in the last 2 weeks")}${chk("sz", "Seizures or eating disorder")}${chk("psy", "Depression or psychiatric illness")}${chk("alc", "Drinks alcohol regularly")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const cpd = parseFloat(v("cpd")), ttf = +v("ttf");
        if (v("cpd") !== "" && !(cpd >= 0 && cpd <= 100)) { out.innerHTML = ul(["Use 0–100 per day."]); return; }
        let hsi = (ttf === 5 ? 3 : ttf === 30 ? 2 : ttf === 60 ? 1 : 0) + (cpd >= 31 ? 3 : cpd >= 21 ? 2 : cpd >= 11 ? 1 : 0);
        L.push(`Heaviness of dependence: ${hsi}/6 — ${hsi >= 5 ? "<b>high</b>" : hsi >= 3 ? "<b>moderate</b>" : "low"} (HSI scoring: expert; time to first use is the strongest marker).`);
        L.push("<b>Advise</b> clearly and personally to quit completely; smokeless tobacco is not a safe alternative (Merck).");
        if (!g("ready")) { L.push("Not ready: brief motivational talk (risks, rewards, roadblocks); offer help at every visit (Merck)."); out.innerHTML = ul(L); return; }
        L.push("Set a quit date within 2 weeks; remove tobacco, tell family, plan for triggers (alcohol, tea, stress); follow up within the first week (Merck).");
        if (g("preg")) L.push("Pregnancy: counselling first; nicotine replacement only if needed and after discussion (expert).");
        else {
          const med = [];
          if (hsi >= 3 || cpd >= 10) med.push("<b>Combination NRT</b>: patch (21 mg/24 h if ≥ 10 cig/day, else 14 mg) plus gum or lozenge 2–4 mg when craving — as effective as varenicline (Merck)");
          else med.push("NRT gum or lozenge 2 mg when craving, or patch 14 mg (Merck)");
          if (!g("psy") && !g("cvd")) med.push("or varenicline 0.5 mg daily ×3 days, twice daily ×4 days, then 1 mg twice daily for 12 weeks (Merck; dosing schedule standard)");
          if (!g("sz")) med.push("or bupropion SR 150 mg daily ×3 days then twice daily (not with seizures or eating disorders)");
          L.push(med.join("; ") + ". None of these are on the Bhutan NEML — check local availability (NEML 2025).");
        }
        if (g("cvd")) L.push("Recent heart attack/stroke: NRT is safe and much safer than smoking (expert).");
        if (g("psy")) L.push("Psychiatric illness: quitting is still beneficial; monitor mood (Merck).");
        if (g("alc")) L.push("Alcohol is linked to relapse — cut down or stop during the quit attempt (Merck).");
        if (v("type") !== "cig") L.push("Chewers: examine the mouth for white/red patches and submucous fibrosis (see oral-cancer, oral-submucous-fibrosis).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    nsipep(el, U) {
      el.innerHTML = `<h4>Needlestick or blood/body-fluid exposure: HIV, hepatitis B and C (Merck; US PHS 2025)</h4>
<div class="row">${sel("ex", "Exposure", [["perc", "Needlestick / cut (percutaneous)"], ["muc", "Splash to eye, mouth or nose"], ["skin", "On non-intact skin"], ["intact", "On intact skin only"]])}${sel("fl", "Fluid", [["blood", "Blood or bloody fluid"], ["oth", "Semen, vaginal, CSF, pleural, amniotic fluid"], ["low", "Urine, saliva, vomit, faeces without visible blood"]])}${num("hrs", "Hours since exposure", "e.g. 3")}</div>
<div class="row">${sel("hiv", "Source HIV status", [["unk", "Unknown / not tested yet"], ["pos", "HIV positive"], ["neg", "HIV negative (rapid test)"]])}${sel("hbs", "Source HBsAg", [["unk", "Unknown"], ["pos", "Positive"], ["neg", "Negative"]])}${sel("vac", "Your hepatitis B vaccine status", [["resp", "Vaccinated, anti-HBs ≥ 10 known"], ["unk", "Vaccinated, response unknown"], ["no", "Not vaccinated / incomplete"]])}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, L = [];
        const ex = v("ex"), fl = v("fl"), hrs = parseFloat(v("hrs")), hiv = v("hiv"), hbs = v("hbs"), vac = v("vac");
        if (v("hrs") !== "" && !(hrs >= 0 && hrs <= 2000)) { out.innerHTML = ul(["Hours must be 0–2000."]); return; }
        L.push("First aid now: wash the wound with soap and water (do not squeeze or scrub); flush eyes/mouth with water or saline for several minutes; report to the infection control focal person (expert).");
        const risk = ex !== "intact" && fl !== "low";
        if (!risk) { L.push("<b>No significant exposure</b> (intact skin, or non-bloody urine/saliva/vomit) — no PEP needed (Merck)."); out.innerHTML = ul(L); return; }
        if (hiv === "neg") L.push("Source HIV-negative on testing — HIV PEP not needed unless the source may be in the window period (Merck).");
        else if (hrs > 72) L.push("<b>More than 72 h</b> — HIV PEP is not recommended; arrange HIV testing at baseline, 6 weeks and 3 months (expert).");
        else L.push(`<b>Start HIV PEP now</b> (${hiv === "pos" ? "known positive source" : "unknown source, start and stop if source tests negative"}) — ideally within 2 h, best within 24–36 h, up to 72 h: 28 days of tenofovir + lamivudine (or emtricitabine) + dolutegravir (TLD); same regimen in pregnancy (Merck/US PHS 2025; Bhutan uses TLD — local).`);
        if (hbs === "neg") L.push("Source HBsAg-negative: complete your hepatitis B vaccination if not done.");
        else if (vac === "resp") L.push("Hepatitis B: you are protected — no treatment (expert).");
        else if (vac === "no") L.push(`<b>Hepatitis B</b>: ${hbs === "pos" ? "HBIG 0.06 mL/kg IM within 24 h (up to 7 days) + start vaccine" : "start vaccine; HBIG if the source is high risk"} (US PHS; expert).`);
        else L.push(`Hepatitis B: check your anti-HBs now; if < 10 IU/L give ${hbs === "pos" ? "HBIG + vaccine booster" : "vaccine booster"} (expert).`);
        L.push("Hepatitis C: no PEP — test source; test yourself at baseline and HCV RNA at 3–6 weeks if source positive (expert).");
        L.push("Baseline tests (you): HIV, HBsAg, anti-HBs, anti-HCV, creatinine; pregnancy test. Safer sex and no blood donation for 3 months (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    fasdcheck(el, U) {
      el.innerHTML = `<h4>Fetal alcohol syndrome / FASD screen (Merck criteria)</h4>
<div class="checks">${chk("pfl", "Short palpebral fissures (≤ 10th centile)")}${chk("lip", "Thin upper lip vermilion")}${chk("phil", "Smooth philtrum")}${chk("grow", "Height and/or weight ≤ 10th centile (before or after birth)")}${chk("hc", "Head circumference ≤ 10th centile or brain anomaly")}${chk("neuro", "Developmental delay, learning, attention or behaviour problems")}${chk("alc", "Confirmed alcohol exposure in pregnancy")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const face = ["pfl", "lip", "phil"].filter(g).length;
        const fas = face >= 2 && g("grow") && (g("hc") || g("neuro"));
        if (!face && !g("grow") && !g("hc") && !g("neuro")) { out.innerHTML = ul(["Tick the findings. Facial features need ≥ 2 of 3 (Merck)."]); return; }
        if (fas) L.push(`<b>Meets the pattern for fetal alcohol syndrome</b> (≥ 2 facial features + growth deficiency + brain/neurodevelopmental involvement)${g("alc") ? " with confirmed exposure" : " — FAS can be diagnosed without confirmed exposure when the full pattern is present"} (Merck).`);
        else if (face >= 2 && (g("hc") || g("neuro"))) L.push("Partial pattern — consider <b>partial FAS</b>; refer for developmental assessment (Merck; FASD categories expert).");
        else if (g("alc") && g("neuro")) L.push("Alcohol exposure + neurodevelopmental problems without the facial features — possible <b>alcohol-related neurodevelopmental disorder</b>; needs multidisciplinary assessment (expert).");
        else L.push("Does not meet criteria now — monitor growth and development; consider other syndromes (expert).");
        L.push("Next: hearing and vision tests, cardiac examination (septal defects), developmental and school assessment, early intervention, support for the family and for the mother's drinking (Merck; expert).");
        L.push("Siblings may also be affected; advise no alcohol in any future pregnancy — no safe amount (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    vvchild(el, U) {
      el.innerHTML = `<h4>Vulval itching or vaginal discharge in a girl before puberty (Merck)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 5")}${sel("dis", "Discharge", [["none", "None / minimal"], ["clear", "Clear or white, no smell"], ["pur", "Yellow-green / purulent"], ["blood", "Blood-stained / foul-smelling"]])}</div>
<div class="checks">${chk("itch", "Itching, worse at night")}${chk("soap", "Bubble bath, scented soap, tight synthetic clothes")}${chk("wipe", "Wipes back to front / poor hygiene")}${chk("st", "Recent sore throat or diarrhoea")}${chk("white", "White, thin, crinkly skin around vulva and anus")}${chk("abuse", "Behaviour change, disclosure, genital injury or STI signs")}${chk("tanner", "Breast development started")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), dis = v("dis");
        if (v("age") !== "" && !(age >= 0 && age <= 15)) { out.innerHTML = ul(["This tool is for girls 0–15 years."]); return; }
        if (g("abuse") || dis === "pur" && age >= 3 && !g("st")) L.push("<b>Consider sexual abuse</b> — test for gonorrhoea, chlamydia, trichomonas; involve child protection; examine gently and document (Merck; see child-abuse).");
        if (g("tanner") && dis === "clear") L.push("Clear/white odourless discharge with breast development = <b>physiological leucorrhoea</b> before menarche — reassure (Merck).");
        if (age >= 0 && age < 0.25 && dis !== "none") L.push("Newborn: white discharge or small withdrawal bleed from maternal oestrogen is normal (Merck).");
        if (dis === "blood") L.push("<b>Blood-stained, foul discharge → foreign body</b> (often toilet paper) until proved otherwise; warm saline irrigation or examination under anaesthesia/vaginoscopy (Merck).");
        if (g("itch")) L.push("Night-time itching → <b>pinworm</b>: sticky-tape test; albendazole 400 mg single dose (all family), repeat in 2 weeks (Merck; dose standard).");
        if (dis === "pur" && g("st")) L.push("Purulent discharge after sore throat or diarrhoea → group A strep or Shigella — swab and treat (amoxicillin/penicillin for strep) (Merck).");
        if (g("white")) L.push("White crinkly 'figure of 8' skin → <b>lichen sclerosus</b> — potent topical steroid; refer (see lichen-sclerosus).");
        if (g("soap") || g("wipe") || !L.length) L.push("<b>Non-specific vulvovaginitis</b> (most common): plain water washing, no soap or bubble baths, front-to-back wiping, cotton underwear, sitz baths, barrier cream (Merck).");
        L.push("Candida is uncommon in toilet-trained girls unless diabetic or after antibiotics (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
