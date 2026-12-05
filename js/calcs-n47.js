/* New-disease batch N-47 calculators (6 Dec 2026, session f75a768b). File: js/calcs-n47.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  behcetcrit(el, U) {
    const C = [["gu", "Recurrent genital ulcers"], ["eye", "Eye lesions (uveitis or retinal vasculitis)"], ["skin", "Skin lesions (acneiform, erythema nodosum, nodules, thrombophlebitis)"], ["path", "Positive pathergy test (no other explanation)"]];
    const O = [["sev", "Sight-threatening posterior uveitis / retinal vasculitis"], ["cns", "CNS involvement (meningitis, parenchymal, sinus thrombosis)"], ["paa", "Pulmonary or aortic aneurysm / haemoptysis"], ["dvt", "Venous thrombosis"], ["gi", "Intestinal ulcers"], ["art", "Arthritis / arthralgia"], ["hsv", "Herpes not excluded for genital ulcers"]];
    el.innerHTML = `<h4>Behçet international criteria and treatment helper (Merck 2024)</h4><div class="row"><label>Oral ulcer episodes in last 12 months<input type="number" data-k="oral" min="0" max="52" step="1"></label><label>Weight (kg)<input type="number" data-k="wt" min="5" max="200" step="0.5"></label></div><p><b>Additional criteria</b></p><div class="checks">${C.map(([k, t]) => chk(k, t)).join("")}</div><p><b>Organ involvement</b></p><div class="checks">${O.map(([k, t]) => chk(k, t)).join("")}${chk("g6", "G6PD tested normal")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const oral = n("oral"), wt = n("wt"), add = C.filter(([k]) => c(k)).length;
      if (isNaN(oral)) L.push("Enter number of oral ulcer episodes in the past year.");
      else if (oral < 3) L.push("Oral ulcers " + oral + "/year — the core criterion (≥ 3 in 1 year) is <b>not met</b>.");
      else L.push("Oral ulcers " + oral + "/year — core criterion met; additional criteria " + add + "/4 → " + (add >= 2 ? "<b>International criteria met for Behçet disease.</b>" : "need ≥ 2 (" + add + " present) — not yet met; review as features evolve."));
      if (c("hsv")) L.push("Swab genital ulcers for herpes before counting them.");
      const tiers = [];
      if (c("cns") || c("paa")) tiers.push("<b>Life-threatening (CNS/aneurysm):</b> IV cyclophosphamide or TNF inhibitor; high-dose corticosteroid.");
      if (c("paa")) tiers.push("<b>No anticoagulation</b> with pulmonary artery aneurysm.");
      if (c("sev")) tiers.push("<b>Eye:</b> same-day ophthalmology; high-dose corticosteroid (prednisone 60–80 mg/day) + azathioprine" + (!isNaN(wt) ? " 2.5 mg/kg = " + Math.round(wt * 2.5) + " mg/day" : " 2.5 mg/kg/day") + "; methotrexate 15–25 mg weekly, ciclosporin 5–10 mg/kg/day" + (!isNaN(wt) ? " (" + Math.round(wt * 5) + "–" + Math.round(wt * 10) + " mg/day)" : "") + ", infliximab/adalimumab if refractory.");
      if (c("eye") && !c("sev")) tiers.push("Eye lesion: ophthalmology; azathioprine preserves vision and prevents new lesions.");
      if (c("dvt")) tiers.push("Venous thrombosis: immunosuppressant prevents recurrence; anticoagulation benefit uncertain" + (c("paa") ? "" : " — exclude pulmonary aneurysm before any anticoagulant") + ".");
      if (c("gi")) tiers.push("Intestinal disease: TNF inhibitor (± azathioprine) for severe attacks.");
      if (c("gu") || (!isNaN(oral) && oral >= 3) || c("skin") || c("art")) tiers.push("Mucocutaneous/joint: topical steroid, local anaesthetic, sucralfate; colchicine 0.6 mg twice daily; apremilast; dapsone 50–100 mg/day" + (c("g6") ? "" : " <b>(test G6PD first)</b>") + "; anti-TNF if colchicine fails.");
      tiers.forEach(t => L.push(t));
      L.push("Steroids relieve attacks but do not reduce relapse frequency — plan steroid-sparing therapy.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  plagueplan(el, U) {
    el.innerHTML = `<h4>Plague treatment and prophylaxis calculator (Merck 2024–26)</h4><div class="row"><label>Weight (kg)<input type="number" data-k="wt" min="2" max="200" step="0.5"></label><label>Age (years)<input type="number" data-k="age" min="0" max="110" step="1"></label><label>Use${"<select data-k=\"use\"><option value=\"tx\">Treatment of a case</option><option value=\"px\">Prophylaxis for a contact</option></select>"}</label><label>Form${"<select data-k=\"form\"><option value=\"bub\">Bubonic / pharyngeal</option><option value=\"pne\">Pneumonic</option><option value=\"sep\">Septicaemic</option><option value=\"men\">Meningitis / endophthalmitis</option></select>"}</label></div><div class="checks">${chk("ren", "Renal function impaired")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const wt = n("wt"), age = n("age"), use = g("use").value, form = g("form").value, child = !isNaN(age) && age < 18;
      const kg = (d, u) => isNaN(wt) ? d + " " + u + "/kg" : Math.round(wt * d * 10) / 10 + " " + u + " (" + d + " " + u + "/kg)";
      if (use === "px") {
        L.push("<b>7 days of oral prophylaxis</b> for close contacts of pneumonic plague or anyone exposed to infected fluids/tissue; temperature every 4 h for 6 days.");
        if (child) L.push("Child: co-trimoxazole " + kg(20, "mg") + " of sulfamethoxazole component every 12 h.");
        else L.push("Adult: doxycycline 100 mg every 12 h <b>or</b> ciprofloxacin 500 mg every 12 h (levofloxacin alternative).");
        if (child && isNaN(wt)) L.push("Enter weight for the child dose.");
      } else {
        if (form === "pne") L.push("<b>Pneumonic plague: strict respiratory isolation + droplet precautions; notify authorities; start antibiotics within 24 h.</b>");
        else if (form === "sep") L.push("<b>Septicaemic plague: start within 24 h; sepsis care.</b>");
        else if (form === "bub") L.push("Bubonic: routine isolation; needle-aspirate bubo (no incision).");
        if (form === "men") L.push("<b>Meningitis/endophthalmitis:</b> chloramphenicol " + kg(25, "mg") + " IV loading dose, then " + kg(12.5, "mg") + " IV/oral every 6 h.");
        else {
          L.push("Gentamicin " + kg(5, "mg") + " IM/IV once daily (or " + kg(2, "mg") + " load, then " + kg(1.7, "mg") + " every 8 h) — 10 days or until 3 days afebrile.");
          if (!child) L.push("Or streptomycin 1 g IM/IV twice daily (adult dose).");
          L.push((child ? "Alternatives" : "Alternative") + ": doxycycline 200 mg load then 100 mg every 12 h for 14 days (adult doses); ciprofloxacin, levofloxacin, moxifloxacin, chloramphenicol also effective." + (form === "bub" ? " Doxycycline acceptable for bubonic/pharyngeal plague." : ""));
          if (child) L.push("Child: Merck gives adult fixed doses — use weight-based paediatric doses from a paediatric formulary for streptomycin, doxycycline and fluoroquinolones.");
        }
        if (c("ren")) L.push("<b>Renal impairment:</b> Merck doses assume normal renal function — reduce aminoglycoside dose/interval and monitor levels.");
        if (isNaN(wt)) L.push("Enter weight for mg doses.");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  meckelplan(el, U) {
    const F = [["prb", "Painless bright-red or maroon rectal bleeding"], ["rep", "Repeated episodes"], ["mel", "Melaena"], ["col", "Colicky pain with vomiting / distension"], ["umb", "Pain and tenderness below or beside the umbilicus"], ["nap", "Appendix normal on imaging or at surgery"], ["shk", "Shock (tachycardia, poor perfusion, hypotension)"], ["fis", "Anal fissure seen"], ["inc", "Diverticulum found incidentally at surgery, no symptoms"], ["ind", "Adjacent ileum indurated (at surgery)"]];
    el.innerHTML = `<h4>Meckel diverticulum suspicion and plan helper (Merck 2026)</h4><div class="row"><label>Age (years)<input type="number" data-k="age" min="0" max="100" step="0.5"></label><label>Haemoglobin (g/dL)<input type="number" data-k="hb" min="2" max="20" step="0.1"></label></div><div class="checks">${F.map(([k, t]) => chk(k, t)).join("")}${chk("scan", "Meckel scan negative")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const age = n("age"), hb = n("hb");
      if (c("shk")) L.push("<b>Resuscitate first</b> — IV access, fluids, crossmatch; shock is unusual for Meckel bleeding in children, so also consider other sources.");
      if (!isNaN(hb)) L.push("Hb " + hb + " g/dL" + (hb < 7 ? " — severe anaemia: transfusion likely needed." : hb < 10 ? " — significant blood loss." : "."));
      if (c("prb")) {
        L.push((c("rep") ? "Repeated " : "") + "painless rectal bleeding" + (!isNaN(age) && age < 11 ? " in a child under 11 — <b>classic Meckel presentation</b>." : " — Meckel possible (bleeding commonest under 11)."));
        if (c("fis")) L.push("Fissure present: small streaks fit a fissure; large painless bleeds still need Meckel work-up.");
        L.push(c("scan") ? "Meckel scan negative — does not exclude a diverticulum without gastric mucosa; capsule endoscopy, enteroscopy, angiography or laparoscopy if bleeding recurs." : "<b>Tc-99m pertechnetate (Meckel) scan</b> — 85–97% sensitive in bleeding children.");
      }
      if (c("mel") && !isNaN(age) && age >= 18) L.push("Adult melaena: Meckel bleeds present this way — also exclude upper GI source; capsule endoscopy/enteroscopy.");
      if (c("col")) L.push("Obstruction picture: supine/erect X-rays, ultrasound (intussusception); <b>early surgery</b> if Meckel-related obstruction.");
      if (c("umb") || c("nap")) L.push("Appendicitis-like pain" + (c("nap") ? " with a normal appendix" : "") + " → think <b>Meckel diverticulitis</b>; ultrasound/CT with oral contrast; usually resected.");
      if (c("ind")) L.push("Indurated adjacent ileum: resect the indurated segment together with the diverticulum.");
      else if (c("prb")) L.push("At surgery for bleeding without ileal induration: diverticulum alone may be resected.");
      if (c("inc")) L.push("Incidental asymptomatic diverticulum: small ones need not be removed; some surgeons resect in children/young adults.");
      if (!L.length) L.push("Tick the presentation to see the suggested work-up.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  microdelcheck(el, U) {
    const S = {
      pws: ["Prader-Willi (paternal 15q11)", [["hyp", "Infant hypotonia / poor feeding"], ["hun", "Insatiable hunger / obesity from childhood"], ["sh", "Small hands and feet, short stature"], ["gen", "Underdeveloped genitals / delayed puberty"], ["pick", "Skin picking, temper outbursts, obsessive behaviour"]]],
      as: ["Angelman (maternal 15q11)", [["sp", "Absent or minimal speech"], ["atx", "Ataxic, jerky 'puppet-like' gait"], ["sz", "Seizures"], ["mic", "Microcephaly"], ["lau", "Frequent laughter, hand-flapping, excitable"]]],
      ws: ["Williams (7q11.23)", [["elf", "Elfin face (periorbital puffiness, wide mouth, small chin)"], ["svas", "Supravalvular aortic stenosis / arterial stenosis"], ["ca", "High calcium in infancy"], ["soc", "Very sociable, talkative; poor visual-spatial skills"], ["hac", "Sensitivity to sound (hyperacusis)"]]],
      dg: ["22q11.2 deletion (DiGeorge/VCFS)", [["chd", "Conotruncal heart defect"], ["clf", "Cleft or submucous cleft palate / nasal speech"], ["lca", "Low calcium / neonatal seizure"], ["inf", "Recurrent infections (small thymus)"], ["psy", "Learning problems, ADHD/autism or later psychiatric illness"]]]
    };
    el.innerHTML = `<h4>Microdeletion pattern matcher (Merck 2025, MedlinePlus Genetics)</h4>${Object.entries(S).map(([s, [t, F]]) => `<p><b>${t}</b></p><div class="checks">${F.map(([k, x]) => chk(s + k, x)).join("")}</div>`).join("")}<div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const sc = Object.entries(S).map(([s, [t, F]]) => [s, t, F.filter(([k]) => c(s + k)).length]).sort((a, b) => b[2] - a[2]);
      const any = sc.some(x => x[2] > 0);
      if (!any) L.push("Tick the features present. A pattern only guides testing — confirmation needs chromosomal microarray or FISH.");
      else {
        sc.filter(x => x[2] > 0).forEach(([s, t, n]) => L.push(t + ": <b>" + n + "/5</b> features" + (n >= 3 ? " — strong pattern." : n === 2 ? " — possible." : ".")));
        const top = sc[0];
        if (top[2] >= 2) {
          L.push("<b>Test:</b> chromosomal microarray (preferred) or FISH for " + top[1].split(" (")[1].replace(")", "") + "; routine karyotype usually misses microdeletions." + (top[0] === "pws" || top[0] === "as" ? " If microarray is normal but suspicion stays high, ask the lab about methylation/UPD testing for 15q11." : ""));
          if (top[0] === "dg") L.push("Now: serum calcium, platelets, immune review, echo, hearing, renal ultrasound; IV calcium gluconate if symptomatic hypocalcaemia.");
          if (top[0] === "ws") L.push("Now: echo for supravalvular aortic stenosis, BP, serum calcium; flag anaesthetic risk.");
          if (top[0] === "pws") L.push("Now: feeding support in infancy; later strict food environment, weight and glucose monitoring, puberty review.");
          if (top[0] === "as") L.push("Now: EEG and seizure plan; communication aids, physiotherapy; scoliosis watch.");
          L.push("When a deletion is found: test parents and offer genetic counselling.");
        }
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  a1atplan(el, U) {
    el.innerHTML = `<h4>AATD interpretation and augmentation helper (Merck 2026)</h4><div class="row"><label>Phenotype / genotype${"<select data-k=\"ph\"><option value=\"\">Not known</option><option value=\"MM\">PI*MM</option><option value=\"MZ\">PI*MZ</option><option value=\"SS\">PI*SS</option><option value=\"SZ\">PI*SZ</option><option value=\"ZZ\">PI*ZZ</option><option value=\"null\">Null-null / Z-null</option></select>"}</label><label>Serum AAT (mg/dL)<input type="number" data-k="lv" min="0" max="600" step="1"></label><label>Assay${"<select data-k=\"as\"><option value=\"rid\">Radial immunodiffusion</option><option value=\"neph\">Nephelometry</option></select>"}</label><label>FEV1 (% predicted)<input type="number" data-k="fev" min="5" max="150" step="1"></label><label>Age (years)<input type="number" data-k="age" min="0" max="100" step="1"></label></div><div class="checks">${chk("smk", "Currently smokes")}${chk("liv", "Liver disease / cirrhosis")}${chk("pan", "Panniculitis")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => parseFloat(g(k).value), out = U.$(".out", el), L = [];
      const ph = g("ph").value, lv = n("lv"), cut = g("as").value === "rid" ? 80 : 50, fev = n("fev"), age = n("age");
      const risk = { MM: "normal", MZ: "minimally increased", SS: "minimally increased", SZ: "slightly increased", ZZ: "high", null: "high" }[ph];
      const two = ["SZ", "ZZ", "null", "SS"].includes(ph);
      if (ph) L.push("PI*" + ph + ": emphysema risk <b>" + risk + "</b>.");
      if (!isNaN(lv)) L.push("Serum AAT " + lv + " mg/dL — " + (lv < cut ? "<b>low</b> (below " + cut + " mg/dL for " + (cut === 80 ? "radial immunodiffusion" : "nephelometry") + "): supports deficiency." : "not below the " + cut + " mg/dL diagnostic cut-off."));
      if (ph === "MZ" && c("smk")) L.push("MZ smoker: faster FEV1 decline than the general population — stop smoking.");
      if (c("smk")) L.push("<b>Smoking cessation first</b> — augmentation is not given to current smokers.");
      const low = !isNaN(lv) && lv < cut;
      if (two && low && !c("smk") && !isNaN(fev)) {
        if (fev < 65 && fev > 35) L.push("<b>Meets usual augmentation criteria</b> (non-smoker, two abnormal alleles, low level, FEV1 " + fev + "% within 35–65%): purified human AAT to keep level &gt; 80 mg/dL (where available).");
        else if (fev >= 65) L.push("FEV1 " + fev + "% — lung function preserved: no augmentation yet; <b>annual spirometry</b> to catch rapid decline.");
        else L.push("FEV1 " + fev + "% — severe disease: augmentation not indicated" + (!isNaN(age) && age < 60 ? "; consider <b>lung transplant</b> referral (age &lt; 60)." : "; lung transplant usually considered under 60."));
      } else if (two && low && isNaN(fev)) L.push("Enter FEV1 to check augmentation eligibility.");
      if (["MM", "MZ"].includes(ph)) L.push("One or two normal alleles — augmentation not indicated.");
      L.push("All: bronchodilators, early treatment of chest infections; test relatives.");
      if (c("liv")) L.push("Liver: supportive care; augmentation does not help; transplant for liver failure; watch for HCC.");
      if (c("pan")) L.push("Panniculitis: dapsone, glucocorticoids or tetracyclines have been used.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
