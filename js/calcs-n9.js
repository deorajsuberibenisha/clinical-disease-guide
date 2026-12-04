/* New-disease batch N-9 calculators (4 Dec 2026). File: js/calcs-n9.js
   perianalplan: ASCRS 2022 anorectal abscess/fistula guideline; Merck anorectal abscess (2025); Bhutan NEML antibiotics. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const r1 = v => Math.round(v * 10) / 10, r2 = v => Math.round(v * 100) / 100;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  perianalplan(el, U) {
    el.innerHTML = `<h4>Perianal abscess / fistula: plan (ASCRS 2022 / Merck 2025)</h4><div class="row">${sel("t", "Presentation", [["abs", "Acute painful swelling (abscess)"], ["fis", "Recurrent discharge from an opening (fistula)"]])}</div><div class="checks" style="margin-top:8px">${chk("four", "Black or dusky skin, crepitus, rapidly spreading, shock")}${chk("deep", "Severe pain with little to see, or fever without local swelling")}${chk("cell", "Spreading cellulitis or systemic signs (fever, tachycardia)")}${chk("dm", "Diabetes")}${chk("imm", "HIV, steroids, chemotherapy or neutropenia")}${chk("rec", "Recurrent, multiple or unusual (granulation tissue, induration)")}${chk("crohn", "Known or suspected Crohn's disease")}${chk("cx", "High/anterior track, woman with anterior fistula, or poor continence")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, t = g("t").value, out = U.$(".out", el);
      if (c("four")) { out.innerHTML = "<p style='margin:0'><b>Possible Fournier gangrene — emergency</b>: resuscitate, broad IV antibiotics, urgent surgical debridement; transfer if no surgeon.</p>"; return; }
      const L = [];
      if (t === "abs") {
        L.push(c("deep") ? "<b>Suspected deep (intersphincteric/ischiorectal/supralevator) abscess</b>: CT or MRI and examination under anaesthesia with drainage in theatre." : "<b>Incision and drainage promptly</b> (do not wait for fluctuance); incise close to the anal verge; break loculations.");
        const abx = c("cell") || c("dm") || c("imm");
        L.push(abx ? "<b>Add antibiotics</b> (cellulitis, systemic infection, diabetes or immunosuppression): ciprofloxacin 500 mg twice daily + metronidazole 400–500 mg 8-hourly, or amoxicillin–clavulanate 625 mg 8-hourly, 5–7 days (IV if septic)." : "No antibiotics needed after drainage in a healthy person with a superficial abscess.");
        if (c("imm")) L.push("Neutropenia: may need antibiotics alone (Merck) — discuss with the treating team.");
        L.push("Check glucose; analgesia, sitz baths, stool softener; review at 48 h. Persisting discharge at 6–8 weeks = fistula.");
      } else {
        const complex = c("cx") || c("crohn") || c("rec");
        L.push(complex ? "<b>Complex fistula</b>: imaging (MRI/endoanal US), loose draining seton, then advancement flap or LIFT by an experienced surgeon; cutting seton only selectively; avoid plug/glue (ASCRS)." : "<b>Simple low fistula with normal continence</b>: lay-open fistulotomy (ASCRS strong).");
        if (c("crohn")) L.push("Crohn's: draining seton + medical therapy; colonoscopy.");
      }
      if (c("rec")) L.push("Recurrent or unusual: <b>biopsy for histology and TB</b> (Xpert/culture), HIV test, glucose; colonoscopy if Crohn's suspected.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
