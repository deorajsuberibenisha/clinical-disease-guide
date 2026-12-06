/* Calculators for batch N-62 (6 Dec 2026): proctitiscause, levatorcheck, srucheck, prolapseplan, fiplan.
   Every rule comes from the sources named on the matching page (Merck Manual Professional, Jan 2025; MedlinePlus). */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    proctitiscause(el, U) {
      el.innerHTML = `<h4>Proctitis: likely cause and first steps</h4><div class="checks">${chk("anal", "Receptive anal intercourse")}${chk("pain", "Intense anorectal pain")}${chk("ves", "Vesicles or small ulcers")}${chk("abx", "Antibiotics in the past 8 weeks")}${chk("rt", "Previous pelvic radiotherapy")}${chk("ibd", "Known IBD or bloody diarrhoea for weeks")}${chk("imm", "Immunocompromised (HIV, transplant)")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = ["Proctoscopy/sigmoidoscopy; rectal swabs (gonorrhoea, chlamydia NAAT/culture, enteric culture, viral tests); syphilis serology; HIV test."];
        if (g("anal")) L.push("<b>Empiric STI treatment</b> after swabs: ceftriaxone 250 mg IM once + doxycycline 100 mg twice daily × 7 days; treat partners.");
        if (g("pain") || g("ves")) L.push("Severe pain or vesicles: think <b>herpes</b> (also gonorrhoea, CMV, mpox) — aciclovir if herpes.");
        if (g("abx")) L.push("Recent antibiotics: stool <b>C. difficile</b> toxin; vancomycin (oral) or fidaxomicin × 10 days if positive.");
        if (g("rt")) L.push("<b>Radiation proctitis</b>: hydrocortisone foam/enema or sucralfate 2 g/20 mL enema twice daily; refer if bleeding persists.");
        if (g("ibd")) L.push("<b>IBD</b>: colonoscopy; steroid or mesalamine suppositories/enemas (see ulcerative colitis).");
        if (g("imm")) L.push("Immunocompromised: consider <b>HSV and CMV</b>; biopsy.");
        out.innerHTML = ul(L);
      });
    },

    levatorcheck(el, U) {
      el.innerHTML = `<h4>Rectal pain: levator syndrome or something else?</h4><div class="checks">${chk("def", "Pain mainly during/after defecation")}${chk("lump", "Tender lump at the anus")}${chk("fever", "Constant throbbing pain, fever or swelling")}${chk("red", "Age > 50, bleeding, weight loss or change in bowel habit")}${chk("short", "Episodes < 20 minutes, unrelated to defecation")}${chk("tend", "Tender or tight levator muscle on rectal exam")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("def")) L.push("Pain with defecation suggests <b>anal fissure</b>.");
        if (g("lump")) L.push("Tender lump suggests a <b>thrombosed haemorrhoid</b>.");
        if (g("fever")) L.push("Constant pain, fever or swelling suggests a <b>perianal abscess</b> — drain.");
        if (g("red")) L.push("<b>Red flags</b>: exclude cancer (endoscopy) before diagnosing levator syndrome.");
        if (!L.length && (g("short") || g("tend"))) L.push("Fits <b>levator syndrome / proctalgia fugax</b>: explain it is benign; sitz bath, mild analgesic; biofeedback or physical therapy if frequent.");
        if (!L.length) L.push("Tick the features present.");
        out.innerHTML = ul(L);
      });
    },

    srucheck(el, U) {
      el.innerHTML = `<h4>Solitary rectal ulcer: what next?</h4><div class="checks">${chk("bx", "Biopsy done and confirms SRUS")}${chk("pro", "Rectal prolapse on straining")}${chk("dig", "Manual disimpaction or prolonged straining")}${chk("bleed", "Heavy or continuing bleeding")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (!g("bx")) L.push("Lesion not yet confirmed: <b>biopsy</b> to exclude cancer.");
        L.push("Bowel regimen with bulk/softening laxatives; stop straining" + (g("dig") ? " and manual disimpaction" : "") + ".");
        if (g("pro")) L.push("Prolapse present: <b>surgical referral</b>.");
        if (g("bleed")) L.push("Check haemoglobin; repeat endoscopy.");
        out.innerHTML = ul(L);
      });
    },

    prolapseplan(el, U) {
      el.innerHTML = `<h4>Rectal prolapse: plan</h4><div class="row">${sel("age", "Patient", [["c", "Child under 6"], ["a", "Adult"]])}</div><div class="checks">${chk("irr", "Cannot be reduced, or dark/painful")}${chk("dia", "Diarrhoea or worms")}${chk("hard", "Hard stools / straining")}${chk("cf", "Recurrent chest infections, poor growth")}${chk("inc", "Faecal incontinence")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, child = U.$("[data-k=age]", el).value === "c", L = [];
        if (g("irr")) L.push("<b>Incarcerated?</b> Urgent surgical review.");
        else L.push("Reduce gently with a warm wet cloth, patient on the side in knee-chest position.");
        if (child) {
          if (g("dia")) L.push("Treat diarrhoea; albendazole for worms.");
          if (g("hard")) L.push("Laxative (lactulose) to stop straining.");
          if (g("cf")) L.push("Consider <b>cystic fibrosis</b> (sweat test).");
          L.push("Strapping the buttocks between stools helps; refer if it persists.");
        } else {
          L.push("Colonoscopy/sigmoidoscopy to exclude other disease; refer for <b>surgery</b> (rectopexy or perineal repair).");
          if (g("inc")) L.push("Incontinence is common and often improves after repair.");
        }
        out.innerHTML = ul(L);
      });
    },

    fiplan(el, U) {
      el.innerHTML = `<h4>Faecal incontinence: treatment planner</h4><div class="checks">${chk("imp", "Hard stool in rectum (impaction)")}${chk("dia", "Loose stools / diarrhoea")}${chk("obs", "Previous difficult vaginal delivery or anal surgery")}${chk("neuro", "Spinal cord disease, diabetes or dementia")}${chk("pro", "Rectal prolapse")}${chk("red", "Bleeding, weight loss or new change in bowel habit")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("red")) L.push("<b>Red flags</b>: colonoscopy to exclude a tumour.");
        if (g("imp")) L.push("<b>Overflow</b>: clear the impaction (enema/suppository) — do not give loperamide.");
        if (g("dia")) L.push("Treat the cause of diarrhoea; then low-residue diet ± loperamide.");
        if (g("pro")) L.push("Treat the prolapse (surgical referral).");
        if (g("obs")) L.push("Possible sphincter injury: endoanal ultrasound; pelvic floor exercises, biofeedback; sphincter repair if a defect.");
        if (g("neuro")) L.push("Timed toileting after meals; suppository or enema at set times.");
        L.push("For all: fluids, fibre ~30 g/day, regular toilet routine, avoid trigger foods, pelvic floor exercises, pads and skin care.");
        out.innerHTML = ul(L);
      });
    }
  });
})();
