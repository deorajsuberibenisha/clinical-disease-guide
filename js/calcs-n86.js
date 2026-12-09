/* Calculators for batch N-86 (9 Dec 2026): onheadcheck, ptosisplan, necklump, ccplan, cescheck.
   Sources as named on each page: Cleveland Clinic occipital neuralgia + Nguyen 2026 + Merck headache approach; EyeWiki congenital
   ptosis + Merck third nerve; Merck neck mass + Shaaban 2026 + Park 2026; Iglesias 2024 + BJS Open 2026 + Moore 2026; Merck cauda
   equina syndrome. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    onheadcheck(el, U) {
      el.innerHTML = `<h4>Back-of-head pain: neuralgia or red flag?</h4>
<div class="checks">${chk("shoot", "Shooting, electric-shock pain over the back of the head")}${chk("block", "Pain relieved by occipital nerve block")}${chk("fever", "Fever")}${chk("neuro", "Weakness, numbness, speech problems or confusion")}${chk("vision", "Double vision or vision loss")}${chk("age50", "New headache after age 50")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const red = ["fever", "neuro", "vision"].filter(g);
        if (red.length) L.push("<b>Red flag present — urgent assessment and imaging</b>; not simple neuralgia (Cleveland Clinic).");
        if (g("age50")) L.push("New headache after 50 is a red flag — investigate (Merck).");
        if (!red.length && !g("age50")) {
          if (g("shoot")) L.push("Pattern fits occipital neuralgia (Nguyen 2026)." + (g("block") ? " Block relief supports the diagnosis (Cleveland Clinic)." : " A diagnostic occipital nerve block can confirm (Cleveland Clinic)."));
          else L.push("Pattern not typical — consider migraine or cervicogenic headache (Nguyen 2026).");
          L.push("Start: heat, massage, physiotherapy; NSAID, muscle relaxant or anticonvulsant (e.g. gabapentin) (Cleveland Clinic).");
          L.push("Refractory: block ± steroid, botulinum toxin, then specialist (decompression or stimulation) (Nguyen 2026).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    ptosisplan(el, U) {
      el.innerHTML = `<h4>Ptosis: urgency and surgical option</h4>
<div class="row">${num("lf", "Levator function (mm)", "e.g. 7")}</div>
<div class="checks">${chk("pupbig", "Pupil on ptosis side larger")}${chk("ophth", "Eye movement limited / double vision")}${chk("pupsmall", "Pupil on ptosis side smaller")}${chk("fluct", "Ptosis fluctuates or worsens when tired")}${chk("child", "Child")}${chk("cover", "Lid covers the pupil / amblyopia found")}${chk("snake", "Recent snakebite")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, lf = numv(el, U, "lf"), L = [];
        if (lf !== null && (isNaN(lf) || lf < 0 || lf > 25)) { out.innerHTML = "Enter levator function from 0 to 25 mm."; return; }
        if (g("snake")) L.push("<b>Snakebite with ptosis = neurotoxic envenomation</b> — antivenom and airway watch (STG).");
        if (g("pupbig") && g("ophth")) L.push("<b>Pupil-involving third nerve palsy — emergency CT/MRI</b> for aneurysm (Merck).");
        else if (g("ophth")) L.push("Pupil-sparing third nerve palsy — often ischaemic (diabetes, hypertension); neurology review (Merck).");
        if (g("pupsmall")) L.push("Possible Horner syndrome — imaging if new (EyeWiki).");
        if (g("fluct")) L.push("Possible myasthenia — ice test, AChR antibodies, single-fibre EMG (EyeWiki).");
        if (g("child")) L.push(g("cover") ? "<b>Amblyopia risk — immediate surgical correction</b> (EyeWiki)." : "Child: vision checks every 3–12 months; surgery often at 3–4 years if not urgent (EyeWiki).");
        if (lf !== null) {
          const band = lf < 4 ? "frontalis suspension" : lf <= 6 ? "levator resection ≥ 22 mm" : lf <= 8 ? "levator resection 16–18 mm" : "levator resection 10–13 mm";
          L.push(`Levator function ${lf} mm → <b>${band}</b> (EyeWiki).`);
        } else L.push("Measure levator function (mm) to choose the operation (EyeWiki).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    necklump(el, U) {
      el.innerHTML = `<h4>Neck lump: likely cyst or red flag?</h4>
<div class="row">${sel("site", "Site", [["mid", "Midline"], ["lat", "Side of neck, front of sternocleidomastoid"], ["other", "Elsewhere"]])}${num("age", "Age (years)", "e.g. 7")}</div>
<div class="checks">${chk("hard", "Hard or fixed")}${chk("big", "Larger than 1.5 cm")}${chk("ulc", "Skin ulceration")}${chk("hoarse", "Persistent hoarseness or swallowing difficulty")}${chk("tender", "Acutely red, tender")}${chk("sinus", "Skin opening that discharges")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, s = U.$("[data-k=site]", el).value, a = numv(el, U, "age"), L = [];
        if (a === null) { out.innerHTML = "Enter age in years."; return; }
        if (isNaN(a) || a < 0 || a > 110) { out.innerHTML = "Enter an age from 0 to 110."; return; }
        const red = ["hard", "big", "ulc", "hoarse"].filter(g);
        if (red.length) L.push(`<b>Red flag (${red.length}) — urgent ENT assessment, imaging and biopsy</b> (Merck).`);
        if (a >= 40 && s === "lat") L.push("Older patient, lateral lump: cancer until proven otherwise (Merck).");
        if (s === "mid") L.push("Midline: likely thyroglossal duct cyst — ultrasound (child) to confirm cyst and normal thyroid; Sistrunk operation (Merck; Shaaban 2026).");
        else if (s === "lat") L.push("Front of SCM: likely second branchial cleft cyst" + (g("sinus") ? " with sinus/fistula" : "") + " — " + (a < 18 ? "ultrasound" : "CT") + "; complete excision (Merck; Park 2026).");
        else L.push(a < 18 ? "Ultrasound first in children (Merck)." : "CT in adults (Merck).");
        if (g("tender")) L.push("Acute tender lump: lymphadenitis or infected cyst — treat infection, excise later (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    ccplan(el, U) {
      el.innerHTML = `<h4>Choledochal cyst: plan</h4>
<div class="row">${sel("type", "Todani type", [["1", "I — extrahepatic dilatation"], ["2", "II — diverticulum"], ["3", "III — choledochocele"], ["4", "IV — extra + intrahepatic"], ["5", "V — intrahepatic only (Caroli)"]])}</div>
<div class="checks">${chk("chol", "Fever + jaundice (cholangitis)")}${chk("panc", "Pancreatitis")}${chk("adult", "Adult")}${chk("unfit", "Not fit or not willing for surgery")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, t = U.$("[data-k=type]", el).value, L = [];
        if (g("chol") || g("panc")) L.push("Treat the acute complication first (" + [g("chol") ? "cholangitis" : "", g("panc") ? "pancreatitis" : ""].filter(Boolean).join(", ") + ").");
        if (t === "1" || t === "4") L.push(`Type ${t === "1" ? "I (commonest, 73%)" : "IV (24%)"}: <b>complete cyst excision + Roux-en-Y hepaticojejunostomy</b> (BJS Open 2026; Iglesias 2024).`);
        else L.push(`Type ${["", "", "II", "III", "", "V"][+t]}: specialist hepatobiliary decision — classification guides surgery.`);
        if (g("adult")) L.push("Adults: invasive cancer 6% (Scandinavia) to 7–11% (Asian cohorts) — supports excision (BJS Open 2026).");
        if (g("unfit")) L.push("Not operated: MRCP surveillance (Moore 2026).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    cescheck(el, U) {
      el.innerHTML = `<h4>Cauda equina red flags (patient with back pain/sciatica)</h4>
<div class="checks">${chk("saddle", "Numbness in saddle area")}${chk("urine", "New urinary retention, frequency or incontinence")}${chk("bowel", "Faecal incontinence")}${chk("sex", "New sexual dysfunction / genital numbness")}${chk("bilat", "Weakness or sciatica in both legs")}${chk("tone", "Reduced anal tone or absent anal wink")}${chk("fever", "Fever or immunosuppression")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const n = ["saddle", "urine", "bowel", "sex", "bilat", "tone"].filter(g).length;
        if (n) {
          L.push(`<b>${n} red flag${n > 1 ? "s" : ""} — suspected cauda equina syndrome: immediate MRI</b> (CT myelography if no MRI) and same-day neurosurgical referral (Merck).`);
          if (g("urine")) L.push("Catheterise retention; record volume.");
          L.push("Sphincter dysfunction or leg weakness = immediate surgical decompression (Merck).");
        } else L.push("No cauda equina red flags ticked — usual back-pain care, with clear advice to return at once if any appear.");
        if (g("fever")) L.push("Fever/immunosuppression: think spinal epidural abscess (Merck cause).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
