/* New-disease batch N-40 calculators (5 Dec 2026). File: js/calcs-n40.js — lsplan.
   lsplan: Merck lichen sclerosus 2025 + Kirtschig Dtsch Arztebl 2016 + De Luca Front Med 2023 (clobetasol 3-month taper). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  lsplan(el, U) {
    el.innerHTML = `<h4>Lichen sclerosus steroid plan (De Luca; Kirtschig; Merck)</h4><div class="row">${sel("grp", "Patient", [["f", "Woman or adolescent girl"], ["m", "Man or adolescent boy"], ["c", "Prepubertal child"]])}${sel("ph", "Phase", [["new", "New diagnosis, not yet treated"], ["done", "Finished the 3-month course"]])}</div><div class="checks" style="margin-top:8px">${chk("thick", "Thickened plaque, lump, ulcer or non-healing area")}${chk("unsure", "Diagnosis uncertain")}${chk("ctrl", "Itch and skin changes controlled")}${chk("phim", "Tight foreskin (phimosis) or narrowed urinary opening")}${chk("scar", "Scarring blocks urine flow or sex")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), grp = g("grp").value, ph = g("ph").value;
      const L = [];
      if (c("thick")) L.push("<b>Biopsy first</b> — rule out squamous cell carcinoma (Merck).");
      else if (c("unsure")) L.push(grp === "c" ? "Diagnosis uncertain in a child: refer to an experienced clinician; biopsy only if needed (Kirtschig)." : "Diagnosis uncertain: biopsy (Merck).");
      if (ph === "new") {
        L.push("<b>Clobetasol propionate 0.05% ointment</b>, a fingertip unit (~0.5 g): <b>month 1 once daily → month 2 alternate days → month 3 twice weekly</b> (De Luca; Kirtschig).");
        if (grp === "c") L.push("Child: use smaller amounts; mometasone may be more suitable (Kirtschig); involve a specialist.");
        else L.push("About 30 g usually lasts an adult at least 3 months (Kirtschig).");
        L.push("Soap substitute, emollient, avoid irritants; review at 3 months.");
      } else {
        if (c("ctrl")) L.push("<b>Maintenance</b>: lowest frequency that keeps it quiet — often twice weekly (Kirtschig; De Luca). Lifelong follow-up.");
        else L.push("<b>Not controlled</b>: check use and amount; repeat course; biopsy if unsure; specialist — tacrolimus 0.1% (NEML) or systemic options (Merck).");
      }
      if (c("phim")) L.push(grp === "f" ? "Narrowed urinary opening: urology/gynaecology review." : "Phimosis/meatal narrowing: clobetasol once daily 1–3 months; <b>circumcision</b> if no response (De Luca).");
      if (c("scar")) L.push("Functional scarring: refer for surgery (De Luca).");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  }

  });
})();
