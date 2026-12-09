/* Calculators for batch N-85 (9 Dec 2026): sclerplan, nldoplan, pylorus, bacheck, puvcheck.
   Sources as named on each page: Merck scleritis (Nov 2025) + EyeWiki scleritis (Oct 2026); Merck dacryocystitis/dacryostenosis
   (Jan 2026) + EyeWiki dacryocystitis (Dec 2026); Bhutan STG §12.4.5 + Merck pyloric stenosis (2025); Merck biliary atresia (Sept
   2025) + Yang 2026; Merck urethral anomalies (Oct 2026). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };
  const r1 = x => Math.round(x * 10) / 10;

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    sclerplan(el, U) {
      el.innerHTML = `<h4>Scleritis: treatment level and work-up</h4>
<div class="row">${sel("type", "Type", [["diffuse", "Diffuse anterior"], ["nodular", "Nodular"], ["necro", "Necrotising"], ["post", "Posterior"]])}${num("wt", "Weight (kg)", "e.g. 60")}</div>
<div class="checks">${chk("nsaidfail", "Not settling on oral NSAID")}${chk("vision", "Vision falling")}${chk("infect", "Possible infection (trauma, surgery, ulcer)")}${chk("ckd", "Kidney disease or peptic ulcer (NSAID caution)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, t = U.$("[data-k=type]", el).value, wt = numv(el, U, "wt"), L = [];
        if (wt !== null && (isNaN(wt) || wt < 20 || wt > 250)) { out.innerHTML = "Enter a weight from 20 to 250 kg."; return; }
        L.push("Work-up for all: CBC, ESR/CRP, RF, ANA, anti-DNA, ANCA, urinalysis, creatinine, BP, syphilis serology, uric acid (EyeWiki).");
        if (t === "post") L.push("Posterior: B-scan ultrasound or MRI (EyeWiki).");
        if (g("infect")) L.push("<b>Exclude infection first</b> — smear/culture before any steroid or immunosuppressant (Merck).");
        const severe = t === "necro" || g("vision") || g("nsaidfail");
        if (!severe) {
          L.push(g("ckd") ? "NSAID caution (kidney/ulcer) — discuss steroid option with ophthalmology." : "Mild–moderate: oral NSAID — ibuprofen 600 mg three times daily or indomethacin 50 mg three times daily (EyeWiki).");
        } else {
          const pd = wt ? ` ≈ <b>${Math.round(wt)} mg/day</b> at 1 mg/kg` : "";
          L.push(`<b>Systemic steroid</b>: prednisone/prednisolone 1 mg/kg/day${pd} (EyeWiki); Merck uses 1–2 mg/kg for 7 days then tapers 10 mg/week.`);
          if (t === "necro") L.push("<b>Necrotising</b>: IV methylprednisolone 0.5–1 g daily (EyeWiki; Merck 1000 mg × 3 days) + immunosuppressant with rheumatology; 86% have systemic disease (Merck).");
        }
        L.push("Topical steroid alone is not enough (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    nldoplan(el, U) {
      el.innerHTML = `<h4>Watery eye / tear sac: next step</h4>
<div class="row">${num("age", "Age (months)", "e.g. 3")}</div>
<div class="checks">${chk("swell", "Red, tender swelling over the tear sac")}${chk("orbit", "Eyelid swelling, fever, painful or reduced eye movement")}${chk("glauc", "Light sensitivity or large/hazy cornea")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, a = numv(el, U, "age"), L = [];
        if (a === null) { out.innerHTML = "Enter age in months."; return; }
        if (isNaN(a) || a < 0 || a > 1300) { out.innerHTML = "Enter an age from 0 to 1300 months."; return; }
        if (g("glauc")) L.push("<b>Possible congenital glaucoma</b> — urgent eye referral, not a simple blocked duct.");
        if (g("orbit")) L.push("<b>Orbital spread</b> — IV antibiotics, culture, CT, urgent eye team (EyeWiki).");
        else if (g("swell")) {
          if (a < 1) L.push("Neonatal dacryocystitis — IV antibiotics and eye team (EyeWiki).");
          else L.push("Acute dacryocystitis: warm compresses + oral anti-staphylococcal antibiotic (cloxacillin or cefalexin); IV if severe or not improving; no probing while infected (Merck; EyeWiki).");
          if (a >= 216) L.push("After it settles: dacryocystorhinostomy assessment (Merck).");
        } else if (a < 12) L.push("Congenital blocked duct: lacrimal sac massage 4–5 times daily; up to 90% clear by 1 year (Merck; EyeWiki).");
        else if (a < 216) L.push("Still watering after 1 year: probing under anaesthesia (Merck) — succeeds in about 70% (EyeWiki).");
        else L.push("Adult watering eye: lacrimal assessment; DCR for blockage (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    pylorus(el, U) {
      el.innerHTML = `<h4>Pyloric stenosis: first steps</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 3.8")}</div>
<div class="checks">${chk("bile", "Vomit is green (bilious)")}${chk("sev", "Severe dehydration (sunken fontanelle, lethargy, poor perfusion)")}${chk("us", "Ultrasound: pyloric muscle ≥ 3 mm, elongated")}${chk("ery", "Given erythromycin in first weeks")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, wt = numv(el, U, "wt"), L = [];
        if (wt !== null && (isNaN(wt) || wt < 1 || wt > 10)) { out.innerHTML = "Enter a weight from 1 to 10 kg."; return; }
        if (g("bile")) { out.innerHTML = ul(["<b>Bilious vomiting is not pyloric stenosis</b> — think malrotation/volvulus: surgical emergency."]); return; }
        if (g("sev")) L.push(wt ? `Normal saline 20 mL/kg = <b>${r1(wt * 20)} mL</b> bolus (STG).` : "Normal saline 20 mL/kg bolus — enter weight for volume (STG).");
        L.push("Stop feeds, nasogastric tube (STG); send electrolytes and blood gas (Merck: hypochloraemic hypokalaemic alkalosis).");
        L.push(g("us") ? "Ultrasound confirms pyloric stenosis (Merck)." : "Confirm with ultrasound: muscle ≥ 3 mm + elongated pylorus (Merck).");
        if (g("ery")) L.push("Early macrolide exposure raises risk (Merck).");
        L.push("Refer to surgery; pyloromyotomy only after fluids and electrolytes corrected (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    bacheck(el, U) {
      el.innerHTML = `<h4>Prolonged jaundice: could it be biliary atresia?</h4>
<div class="row">${num("age", "Baby's age (days)", "e.g. 21")}</div>
<div class="checks">${chk("jaund", "Still jaundiced")}${chk("pale", "Pale, chalky or white stools")}${chk("urine", "Dark urine")}${chk("liver", "Enlarged liver or spleen")}${chk("direct", "Direct (conjugated) bilirubin raised")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, a = numv(el, U, "age"), L = [];
        if (a === null) { out.innerHTML = "Enter the baby's age in days."; return; }
        if (isNaN(a) || a < 0 || a > 365) { out.innerHTML = "Enter an age from 0 to 365 days."; return; }
        const red = g("pale") || g("urine") || g("direct");
        if (red) {
          L.push("<b>Urgent</b>: total and direct bilirubin, ultrasound, and same-week referral to paediatric surgery/hepatology (Merck).");
          L.push(a < 30 ? "Age under 30 days — the best window for Kasai surgery (Merck)." : a < 60 ? "Age 30–59 days — refer now; results worsen at 60 days (Merck)." : "Age 60 days or more — Kasai success markedly reduced; refer urgently to surgeon and transplant team (Merck).");
          L.push("Give vitamin K; fat-soluble vitamins are very important (Merck).");
        } else if (g("jaund") && a >= 14) {
          L.push("Jaundice at 2 weeks or more: check total and direct bilirubin and look at the stools (Merck).");
        } else if (g("jaund")) {
          L.push("Under 2 weeks: manage as newborn jaundice; recheck at 2 weeks if still yellow (Merck: investigate at 2 weeks).");
        } else L.push("No warning signs ticked.");
        if (g("liver")) L.push("Enlarged liver or spleen supports cholestatic disease (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    puvcheck(el, U) {
      el.innerHTML = `<h4>Posterior urethral valves: how urgent?</h4>
<div class="checks">${chk("male", "Boy")}${chk("hn", "Bilateral hydronephrosis (antenatal or postnatal)")}${chk("oligo", "Oligohydramnios in pregnancy")}${chk("stream", "Weak, dribbling stream or straining")}${chk("bladder", "Palpable/thick-walled bladder")}${chk("uti", "Febrile UTI")}${chk("resp", "Breathing difficulty at birth")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const n = ["hn", "oligo", "stream", "bladder", "uti"].filter(g).length;
        if (!g("male")) L.push("PUV occurs in boys; for girls consider other causes of hydronephrosis.");
        else if (n === 0) L.push("No suggestive findings ticked.");
        else {
          L.push(`<b>${n >= 2 ? "Strong" : "Possible"} suspicion of PUV</b> — ultrasound kidneys and bladder, creatinine, then <b>urgent VCUG</b> (Merck).`);
          if (g("uti")) L.push("Treat the UTI now (see UTI-child).");
          L.push("Valve ablation at diagnosis (or vesicostomy) to protect the kidneys (Merck).");
        }
        if (g("resp")) L.push("Breathing difficulty: possible lung hypoplasia from oligohydramnios — neonatal intensive care (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
