/* Calculators for batch N-84 (9 Dec 2026): kcladder, rpcare, hintscheck, vurplan, hypoplan.
   Sources as named on each page: Merck keratoconus (Jun 2026) + EyeWiki keratoconus (Aug 2026); Merck + EyeWiki retinitis
   pigmentosa (Jun 2026); Merck vestibular neuronitis (Sept 2026); Merck VUR (Oct 2026); Merck urethral anomalies (Oct 2026) +
   Alqadrie, Children 2026 (PMC13703442). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    kcladder(el, U) {
      el.innerHTML = `<h4>Keratoconus: where on the treatment ladder?</h4>
<div class="row">${num("age", "Age (years)", "e.g. 16")}${num("pach", "Thinnest corneal thickness (µm), if known", "e.g. 470")}</div>
<div class="checks">${chk("prog", "Progression documented on topography")}${chk("rub", "Eye rubbing / allergic itch")}${chk("glasses", "Glasses give good vision")}${chk("lensok", "Rigid/scleral lenses give good vision and are tolerated")}${chk("scar", "Central corneal scar")}${chk("hydrops", "Sudden cloudy, painful, watering eye (hydrops)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, age = numv(el, U, "age"), pach = numv(el, U, "pach"), L = [];
        if (age !== null && (isNaN(age) || age < 0 || age > 100)) { out.innerHTML = "Enter an age from 0 to 100."; return; }
        if (pach !== null && (isNaN(pach) || pach < 100 || pach > 800)) { out.innerHTML = "Enter a corneal thickness from 100 to 800 µm."; return; }
        if (g("hydrops")) L.push("<b>Acute hydrops</b>: cycloplegic + sodium chloride 5% drops/ointment; no rubbing; settles over weeks–months — refer (EyeWiki).");
        if (g("rub")) L.push("Stop eye rubbing; treat allergic itch (EyeWiki).");
        if (g("prog")) L.push("<b>Progressing</b>: corneal cross-linking — the main disease-modifying treatment" + (age !== null && age <= 18 ? "; in children do it promptly once progression is shown (EyeWiki)." : " (EyeWiki)."));
        else L.push("No documented progression: repeat topography" + (age !== null && age <= 18 ? " every 3–6 months (child, EyeWiki)." : " to monitor (EyeWiki)."));
        if (g("scar")) L.push("Central scar: corneal transplant (DALK if endothelium healthy, else PK) (Merck; EyeWiki).");
        else if (g("glasses")) L.push("Vision: glasses or soft toric lenses suffice for now (Merck).");
        else if (g("lensok")) L.push("Vision: continue rigid/hybrid/scleral lenses (Merck).");
        else {
          L.push("Vision: move up the lens ladder — RGP → hybrid → scleral (Merck).");
          if (pach !== null) L.push(pach > 450 ? "If lenses not tolerated: ring segments possible (thickness &gt; 450 µm; mild–moderate disease) (EyeWiki)." : "Thickness ≤ 450 µm: not suitable for ring segments; transplant if lenses fail (EyeWiki).");
          else L.push("If lenses fail or are not tolerated: ring segments (needs &gt; 450 µm) or transplant (Merck; EyeWiki).");
        }
        L.push("No laser refractive surgery (EyeWiki).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    rpcare(el, U) {
      el.innerHTML = `<h4>Retinitis pigmentosa: care checklist</h4>
<div class="checks">${chk("child", "Child")}${chk("cme", "Central vision worse / macular oedema on OCT")}${chk("cat", "Cataract")}${chk("cantread", "Cannot read with the better eye")}${chk("hear", "Hearing loss")}${chk("rpe65", "Genetic test: biallelic RPE65")}${chk("vita", "Considering vitamin A")}${chk("preg", "Pregnant or planning pregnancy")}${chk("renal", "Kidney failure")}${chk("doxy", "On long-term doxycycline")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        L.push("For everyone: low-vision assessment, UV/blue-blocking sunglasses, genetic counselling, yearly acuity and fields (EyeWiki).");
        if (g("child")) L.push("Child with night blindness: rule out vitamin A deficiency first; school and mobility support.");
        if (g("cme")) L.push("Macular oedema: oral acetazolamide or dorzolamide drops (Merck; EyeWiki).");
        if (g("cat")) L.push(g("cantread") ? "Cataract and cannot read with better eye: cataract surgery — 83% gained 2 lines (EyeWiki)." : "Cataract: defer surgery until reading with the better eye fails (EyeWiki).");
        if (g("hear")) L.push("Hearing loss: think Usher syndrome — audiology (Merck; EyeWiki).");
        if (g("rpe65")) L.push("Biallelic RPE65: refer for voretigene neparvovec gene therapy (Merck).");
        if (g("vita")) {
          const no = ["preg", "renal", "doxy"].filter(g);
          if (no.length) L.push("<b>Do not use high-dose vitamin A</b> (" + no.map(x => ({ preg: "pregnancy/planning", renal: "kidney failure", doxy: "long-term doxycycline" })[x]).join(", ") + ") (EyeWiki).");
          else L.push("Vitamin A palmitate 15,000 IU daily (adult) may slow decline — serum vitamin A and liver tests before and yearly; specialist decision (Merck; EyeWiki). Avoid high-dose vitamin E.");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    hintscheck(el, U) {
      el.innerHTML = `<h4>HINTS: peripheral or central?</h4>
<div class="row">${sel("hi", "Head impulse test", [["", "— choose —"], ["abn", "Abnormal (corrective saccade)"], ["norm", "Normal"]])}${sel("ny", "Nystagmus", [["", "— choose —"], ["uni", "Horizontal, one direction only"], ["chg", "Direction-changing, vertical or torsional"]])}${sel("sk", "Test of skew", [["", "— choose —"], ["no", "No skew"], ["yes", "Skew deviation present"]])}</div>
<div class="checks">${chk("neuro", "Any other neurological sign (weakness, speech, ataxia — cannot stand)")}${chk("hear", "New hearing loss or tinnitus")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const hi = v("hi"), ny = v("ny"), sk = v("sk");
        const central = hi === "norm" || ny === "chg" || sk === "yes" || g("neuro");
        if (central) {
          L.push("<b>Central pattern — treat as stroke until proven otherwise</b>: emergency work-up, MRI (Merck).");
        } else if (!hi || !ny || !sk) {
          L.push("Complete all three HINTS tests (Merck). Use only for continuous vertigo with nystagmus.");
        } else {
          L.push("<b>Peripheral pattern</b>: consistent with vestibular neuritis (Merck).");
          L.push(g("hear") ? "Hearing loss/tinnitus: labyrinthitis — audiology and ENT (Merck)." : "No hearing loss: vestibular neuritis (Merck).");
          L.push("Short-term antiemetic (e.g. promethazine every 6–8 h); stop within days; vestibular rehabilitation (Merck).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    vurplan(el, U) {
      el.innerHTML = `<h4>VUR: severity and prophylaxis</h4>
<div class="row">${sel("gr", "Highest VCUG grade", [["1", "Grade I — ureter only"], ["2", "Grade II — to pelvis, calyces not dilated"], ["3", "Grade III — ureter and pelvis dilated, minimal blunting"], ["4", "Grade IV — more dilatation, fornix angles lost"], ["5", "Grade V — ureter, pelvis and calyces grossly dilated"]])}</div>
<div class="checks">${chk("inf", "Age under 1 year")}${chk("recur", "Recurrent febrile UTIs")}${chk("bbd", "Significant bladder/bowel dysfunction (constipation, holding, wetting)")}${chk("brk", "Breakthrough UTI on prophylaxis")}${chk("scar", "Renal scarring or poor kidney growth")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, gr = +U.$("[data-k=gr]", el).value, L = [];
        const grp = gr <= 2 ? "mild" : gr === 3 ? "moderate" : "severe";
        L.push(`Grade ${gr}: <b>${grp}</b> reflux (Merck).`);
        const why = [];
        if (gr >= 4) why.push("severe VUR");
        if (gr >= 3 && g("inf")) why.push("grade III–V under 1 year");
        if (g("recur")) why.push("recurrent febrile UTI");
        if (g("bbd")) why.push("bladder/bowel dysfunction");
        if (why.length) L.push(`<b>Continuous antibiotic prophylaxis advised</b> (${why.join(", ")}) — cotrimoxazole at bedtime, nitrofurantoin at dinnertime or cephalexin twice daily; dose by weight from the drug card (Merck).`);
        else L.push("Prophylaxis: no consensus for mild–moderate VUR — individual decision; treat every febrile UTI promptly (Merck).");
        if (g("bbd")) L.push("Treat constipation and voiding problems — they prolong VUR (Merck).");
        if (g("brk") || g("scar")) L.push("<b>Refer for surgery</b>: endoscopic bulking injection or ureteric reimplantation (Merck).");
        if (gr <= 3) L.push("Mild–moderate reflux often resolves over months to years (Merck).");
        L.push("Monitor: ultrasound every 12 months, VCUG every 1–2 years, blood pressure each visit (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    hypoplan(el, U) {
      el.innerHTML = `<h4>Hypospadias: assess and refer</h4>
<div class="row">${sel("pos", "Urine opening", [["distal", "Distal — glans or near the tip (coronal)"], ["mid", "Midshaft"], ["prox", "Proximal — penoscrotal, scrotal or perineal"]])}</div>
<div class="checks">${chk("udt", "One or both testes undescended / impalpable")}${chk("micro", "Very small penis or under-virilised genitalia")}${chk("fam", "Family history of hypospadias or DSD")}${chk("chordee", "Downward bend (chordee)")}${chk("circ", "Parents planning circumcision")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, pos = U.$("[data-k=pos]", el).value, L = [];
        const dsd = pos === "prox" || g("udt") || g("micro") || g("fam");
        if (dsd) {
          L.push("<b>Genetic and endocrine work-up</b> (karyotype, hormones) before assuming sex — paediatric/endocrine referral (Alqadrie 2026).");
          if (pos === "prox" && g("udt")) L.push("Proximal + undescended testis: a genetic difference is found in about a third to a half (Alqadrie 2026).");
        } else L.push("Isolated distal/midshaft hypospadias with both testes down: no genetic tests needed (Alqadrie 2026).");
        if (g("circ")) L.push("<b>Do not circumcise</b> — the foreskin may be needed for the repair (Merck).");
        L.push("Refer to paediatric surgeon/urologist; repair at about 6 months" + (g("chordee") ? ", with chordee correction" : "") + " (Merck).");
        if (pos === "distal" && !g("chordee")) L.push("Mild distal type: repair is for function or appearance — discuss with parents (Merck).");
        L.push("Lifelong follow-up: stream, curvature, transition to adult urology (Alqadrie 2026).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
