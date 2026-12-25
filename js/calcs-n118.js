/* Calculators for batch N-118 (16 Dec 2026). Sources as named on each page. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    ingrowntoe(el, U) {
      el.innerHTML = `<h4>Ingrown toenail: stage and plan</h4>
<div class="row">${num("age", "Age (years)", "e.g. 16")}${num("rec", "Previous episodes on this toe", "e.g. 0")}</div>
<div class="checks">${chk("pain", "Pain at nail corner/fold")}${chk("pus", "Pus or discharge")}${chk("gran", "Granulation tissue over the fold")}${chk("cell", "Spreading redness up the toe or foot / fever")}${chk("dm", "Diabetes")}${chk("pad", "Poor foot pulses / peripheral arterial disease")}${chk("nospike", "Granulation tissue but no nail edge in the fold")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = v("age"), rec = v("rec");
        if (!isNaN(age) && !(age >= 0 && age <= 110)) { out.innerHTML = ul(["Check age (0–110)."]); return; }
        if (!isNaN(rec) && !(rec >= 0 && rec <= 50)) { out.innerHTML = ul(["Check number of episodes (0–50)."]); return; }
        if (g("nospike")) { out.innerHTML = ul(["Granulation tissue without an ingrowing nail edge: <b>biopsy</b> to exclude amelanotic melanoma (Merck)."]); return; }
        const stage = g("gran") ? 3 : g("pus") ? 2 : g("pain") ? 1 : 0;
        if (!stage) { out.innerHTML = ul(["Tick the findings."]); return; }
        L.push(`<b>Stage ${stage}</b> — ${["", "inflammatory", "infected (paronychia)", "chronic with granulation tissue"][stage]} (stage scheme expert).`);
        if (stage === 1) L.push("Conservative: wide toe-box shoes, tape the fold away, cotton wisp under the nail corner, warm soaks; cut nails straight across (Merck; soaks expert).");
        if (stage >= 2) L.push("Partial nail avulsion of the lateral edge under a plain lidocaine ring block; curette granulation (Merck).");
        if ((!isNaN(rec) && rec >= 1) || stage === 3) L.push(g("pad") ? "Recurrent/chronic but <b>arterial insufficiency</b>: do NOT use phenol — surgical wedge excision or vascular advice first (Merck)." : "Recurrent or chronic: add phenol (or sodium hydroxide) to the lateral matrix to stop regrowth (Merck).");
        if (!isNaN(age) && age < 20 && !isNaN(rec) && rec >= 1) L.push("Under 20 with recurrence: X-ray the toe to exclude subungual osteochondroma (Merck).");
        if (g("cell")) L.push("Spreading cellulitis or fever: oral antibiotic (e.g. cefalexin) as well as removing the nail spike (expert).");
        else if (stage === 2) L.push("Local pus only: draining/removing the nail edge is the treatment; antibiotics usually not needed (expert).");
        if (g("dm") || g("pad")) L.push("Diabetes/PAD: check pulses and glucose, see within 48 h, low threshold for antibiotics and specialist foot review (Merck risk; expert).");
        L.push("Aftercare: soaks and clean dressing until healed (2–4 weeks); review if spreading redness (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    blephplan(el, U) {
      el.innerHTML = `<h4>Blepharitis: stepwise plan</h4>
<div class="row">${sel("type", "Presentation", [["chronic", "Chronic, recurring (months)"], ["acuteu", "Acute with crusts/ulcers at lash base"], ["acuten", "Acute itchy swelling, no ulcer"]])}${num("age", "Age (years)", "e.g. 45")}${num("wk", "Weeks of lid hygiene already done", "e.g. 0")}</div>
<div class="checks">${chk("ves", "Vesicles / clear discharge (viral)")}${chk("ros", "Facial rosacea or recurrent styes/chalazia")}${chk("demo", "Cylindrical collars around lash bases (Demodex)")}${chk("uni", "One eye only with lash loss or lid thickening")}${chk("photo", "Pain, light sensitivity or reduced vision")}${chk("preg", "Pregnant")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, s = k => U.$(`[data-k=${k}]`, el).value, L = [];
        const age = v("age"), wk = v("wk"), t = s("type");
        if (!isNaN(age) && !(age >= 0 && age <= 110)) { out.innerHTML = ul(["Check age (0–110)."]); return; }
        if (!isNaN(wk) && !(wk >= 0 && wk <= 520)) { out.innerHTML = ul(["Check weeks (0–520)."]); return; }
        if (g("photo")) L.push("<b>Refer to eye clinic</b> — pain, photophobia or reduced vision suggest corneal involvement (keratitis) (expert).");
        if (g("uni")) L.push("<b>Unilateral with lash loss/thickening</b>: biopsy to exclude eyelid carcinoma (Merck).");
        L.push("All types: warm compresses 5–10 min once or twice daily, then lid massage and lid scrubs twice daily (2–3 drops baby shampoo in ½ cup warm water) (Merck; duration expert).");
        if (t === "acuteu") L.push(g("ves") ? "Viral ulcerative (HSV/VZV): systemic antiviral — aciclovir for HSV; valaciclovir/famciclovir for zoster (Merck)." : "Bacterial ulcerative: antibiotic ointment (bacitracin/polymyxin or erythromycin) to lid margins (Merck).");
        if (t === "acuten") L.push("Allergic/contact: stop the trigger (rubbing, new drops/cosmetics); cool compresses; if swelling persists > 24 h, short topical steroid (e.g. fluorometholone) (Merck).");
        if (t === "chronic") {
          if (isNaN(wk) || wk < 4) L.push("Continue hygiene for at least 4–6 weeks before judging response (Merck 'weeks'; expert).");
          else {
            L.push("Unresponsive after weeks of hygiene: add antibiotic ointment (bacitracin/erythromycin) or drops (azithromycin 1%) to lid margin (Merck).");
            if (g("ros") || wk >= 8) L.push(g("preg") || (!isNaN(age) && age < 8) ? "Refractory: oral azithromycin (avoid tetracyclines in pregnancy and under 8) (Merck; restrictions expert)." : "Refractory MGD/rosacea: oral doxycycline 50–100 mg daily for 6–12 weeks, or azithromycin (Merck; dose expert).");
          }
          if (g("demo")) L.push("Demodex: tea-tree oil lid wipes or hypochlorous acid 0.01%; lotilaner if unresponsive and available (Merck).");
        }
        L.push("Use artificial tears for associated dry eye; treat scalp seborrhoea and rosacea (Merck; tears expert). It is chronic — keep up lid hygiene (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    scarletrx(el, U) {
      el.innerHTML = `<h4>Scarlet fever / strep throat: antibiotic dose</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 20")}${sel("reg", "Regimen", [["amox", "Amoxicillin (STG / Merck)"], ["penv", "Penicillin V (Merck)"], ["bpg", "Benzathine penicillin IM, single dose (STG weight bands)"], ["azi", "Azithromycin (penicillin allergy)"]])}</div>
<div class="checks">${chk("shock", "Very unwell: low BP, confusion, spreading limb pain/swelling")}${chk("arf", "Past rheumatic fever / rheumatic heart disease")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, s = k => U.$(`[data-k=${k}]`, el).value, L = [];
        const wt = v("wt"), reg = s("reg");
        if (g("shock")) { out.innerHTML = ul(["<b>Possible invasive GAS / toxic shock</b> — hospital now: sepsis bundle, IV antibiotics (e.g. benzylpenicillin + clindamycin) (Merck GAS necrotising/invasive; expert)."]); return; }
        if (isNaN(wt)) { out.innerHTML = ul(["Enter weight."]); return; }
        if (!(wt >= 3 && wt <= 150)) { out.innerHTML = ul(["Check weight (3–150 kg)."]); return; }
        const r1 = x => Math.round(x);
        if (reg === "amox") {
          const tds = Math.min(500, r1(wt * 15));
          L.push(`Amoxicillin ${tds} mg three times daily (15 mg/kg TDS; adult 500 mg TDS) (STG) — give 10 days for scarlet fever (Merck).`);
          L.push(`Alternative once-daily: ${Math.min(1000, r1(wt * 50))} mg once daily (50 mg/kg, max 1 g) × 10 days (Merck).`);
        } else if (reg === "penv") {
          L.push(`Penicillin V ${wt < 27 ? "250" : "500"} mg every 8–12 hours for 10 days (Merck: 250 mg if < 27 kg).`);
        } else if (reg === "bpg") {
          L.push(`Benzathine penicillin G ${wt < 30 ? "600,000" : "1.2 million"} units deep IM once (1.2 million from 30 kg: Bhutan STG weight bands, given for rheumatic fever; Merck changes at 27 kg).`);
        } else {
          L.push(`Azithromycin ${Math.min(500, r1(wt * 12))} mg once daily for 5 days (12 mg/kg, max 500 mg) — penicillin allergy only; macrolide resistance exists (Merck; dose expert).`);
        }
        L.push("Paracetamol or ibuprofen, fluids, salt-water gargles (STG). Off school until 24 h of antibiotics (expert).");
        if (g("arf")) L.push("Previous rheumatic fever: treat promptly and confirm secondary prophylaxis (monthly benzathine) is up to date (STG).");
        L.push("Return if dark urine/swelling (glomerulonephritis) or joint/chest pain (rheumatic fever) in the next weeks (Merck sequelae; expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    hirsutchk(el, U) {
      el.innerHTML = `<h4>Hirsutism: red flags, cause and plan</h4>
<div class="row">${num("mfg", "Modified Ferriman–Gallwey score (0–36)", "e.g. 10")}${num("tr", "Total testosterone ÷ upper reference limit", "e.g. 1.4")}${num("dh", "DHEAS (mcg/dL)", "e.g. 250")}</div>
<div class="checks">${chk("rapid", "Abrupt onset / rapid progression (months)")}${chk("viril", "Virilisation: deep voice, clitoromegaly, male-pattern balding, muscle bulk")}${chk("mass", "Pelvic or abdominal mass")}${chk("irr", "Irregular periods / anovulation")}${chk("an", "Acanthosis nigricans / obesity")}${chk("cush", "Cushingoid features")}${chk("gal", "Galactorrhoea")}${chk("drug", "Anabolic steroids, testosterone, minoxidil, phenytoin, ciclosporin")}${chk("preg", "Wants pregnancy soon")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const mfg = v("mfg"), tr = v("tr"), dh = v("dh");
        if (!isNaN(mfg) && !(mfg >= 0 && mfg <= 36)) { out.innerHTML = ul(["mFG score is 0–36."]); return; }
        if (!isNaN(tr) && !(tr >= 0 && tr <= 30)) { out.innerHTML = ul(["Check testosterone ratio (0–30)."]); return; }
        if (!isNaN(dh) && !(dh >= 0 && dh <= 3000)) { out.innerHTML = ul(["Check DHEAS (0–3000 mcg/dL)."]); return; }
        const red = g("rapid") || g("viril") || g("mass") || tr > 3 || dh > 600;
        if (red) L.push("<b>Red flag</b> (rapid onset, virilisation, mass, testosterone > 3× ULN or DHEAS > 600 mcg/dL): urgent pelvic ultrasound and adrenal CT/MRI to exclude an androgen-secreting tumour (Merck).");
        if (!isNaN(mfg)) L.push(mfg >= 8 ? `mFG ${mfg}: hirsutism (≥ 8 common cut-off; lower thresholds used for Asian women) (Endocrine Society via Merck citation; thresholds expert).` : `mFG ${mfg}: below the usual cut-off — may still distress the patient; South Asian norms differ (expert).`);
        if (g("drug")) L.push("Medication/steroid cause likely — stop or change it (Merck).");
        if (g("cush")) L.push("Cushingoid: 24-h urinary free cortisol (Merck).");
        if (g("gal") || g("irr")) L.push("Check prolactin (Merck).");
        if (!red && (g("irr") || g("an"))) L.push("Pattern suggests <b>PCOS</b> (commonest cause): LH/FSH, glucose/HbA1c, lipids; consider early-morning 17-OH progesterone for non-classic CAH (Merck; 17-OHP expert).");
        if (!red && !g("irr") && !g("an") && !g("drug") && !(tr > 1)) L.push("Regular cycles and normal testosterone: probably familial/idiopathic hirsutism (Merck).");
        L.push("Treatment: hair removal (threading, waxing, shaving, laser/electrolysis); eflornithine cream for the face; weight loss if overweight (Merck).");
        L.push(g("preg") ? "Wants pregnancy: avoid antiandrogens and COC; mechanical methods ± eflornithine; treat PCOS anovulation (Merck; expert)." : "Hormonal: combined oral contraceptive first; add spironolactone 25–100 mg twice daily (or finasteride) after ~6 months if needed — always with reliable contraception (Merck; timing expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    odourplan(el, U) {
      el.innerHTML = `<h4>Body odour: type and plan</h4>
<div class="row">${sel("site", "Main site", [["ax", "Armpits"], ["feet", "Feet"], ["folds", "Groin / skin folds"], ["whole", "Whole body / breath / urine"]])}</div>
<div class="checks">${chk("sweat", "Heavy sweating")}${chk("pits", "Small craters on soles")}${chk("patch", "Brown/red patches in folds")}${chk("fish", "Fishy smell, worse after eggs/fish")}${chk("diet", "Curry, garlic, onion, alcohol or penicillin recently")}${chk("ill", "Unwell: diabetes, kidney or liver disease")}${chk("none", "Others cannot smell it")}${chk("tried", "Hygiene + antiperspirant already tried 4 weeks")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, s = U.$("[data-k=site]", el).value, L = [];
        if (g("none")) { out.innerHTML = ul(["No odour detectable by others: consider olfactory reference disorder — sensitive mental health assessment (expert)."]); return; }
        if (s === "ax") L.push("Apocrine (armpit) bromhidrosis: antiseptic soap daily for a few days, shave/trim hair, change sweaty clothes promptly, antiperspirant at night (Merck).");
        if (s === "feet") L.push("Eccrine (foot) bromhidrosis: wash and dry well, alternate shoes, absorbent cotton/wool socks, antiperspirant to soles (Merck mechanism; foot care expert).");
        if (s === "folds") L.push("Skin folds: keep dry, treat intertrigo; antiseptic wash (Merck; expert).");
        if (g("pits")) L.push("Pitted keratolysis likely — topical erythromycin/clindamycin + drying measures (expert).");
        if (g("patch")) L.push("Possible erythrasma/intertrigo — Wood's lamp; topical antibiotic or antifungal (expert).");
        if (g("fish")) L.push("Fishy odour: consider trimethylaminuria — urine test, dietary choline reduction (expert).");
        if (g("diet")) L.push("Foods/drugs (curry, garlic, onion, alcohol, penicillin) can cause eccrine odour (Merck).");
        if (g("ill") || s === "whole") L.push("Systemic odour: check glucose/ketones, renal and liver function (expert).");
        if (g("sweat")) L.push("Treat sweating too — aluminium chloride; see hyperhidrosis chapter (Merck: antiperspirants reduce sweat).");
        if (g("tried")) L.push("Persistent: short course topical clindamycin or erythromycin (Merck); then dermatology — botulinum toxin, devices, surgery have variable results (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }

  });
})();
